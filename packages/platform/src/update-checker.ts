import { z } from "zod";
import {
  HELLE_APP_VERSION,
  HELLE_DEFAULTS,
  HELLE_LATEST_RELEASE_API_URL,
  HELLE_RELEASES_URL,
  HOST_PLATFORM_CODES,
  UPDATE_STATUS_CODES,
  type HostPlatformCode,
  type UpdateStatusCode,
} from "@helle/i18n";
import { detectHostPlatform, postNativeBridgeCommand } from "./bridge-client";

const APP_CFG = HELLE_DEFAULTS.app;

const GitHubReleaseAssetSchema = z.object({
  name: z.string().min(1),
  browser_download_url: z.string().url(),
});

const GitHubLatestReleaseSchema = z.object({
  tag_name: z.string().min(1),
  html_url: z.string().url(),
  draft: z.boolean().optional(),
  prerelease: z.boolean().optional(),
  assets: z.array(GitHubReleaseAssetSchema).optional(),
});

export interface HelleUpdateReport {
  status: UpdateStatusCode;
  currentVersion: string;
  latestVersion: string;
  releaseUrl: string;
}

export function normalizeVersionTag(raw: string): string {
  return raw.trim().replace(/^[vV]/, "");
}

function parseSemverTriplet(raw: string): readonly [number, number, number] | null {
  const cleaned = normalizeVersionTag(raw);
  const match = /^(\d+)\.(\d+)\.(\d+)/.exec(cleaned);
  if (!match) return null;
  const major = Number(match[1]);
  const minor = Number(match[2]);
  const patch = Number(match[3]);
  if (Number.isNaN(major) || Number.isNaN(minor) || Number.isNaN(patch)) return null;
  return [major, minor, patch] as const;
}

export function isRemoteVersionNewer(currentVersion: string, remoteTagOrVersion: string): boolean {
  const curr = parseSemverTriplet(currentVersion);
  const rem = parseSemverTriplet(remoteTagOrVersion);
  if (!curr || !rem) return false;
  if (rem[0] !== curr[0]) return rem[0] > curr[0];
  if (rem[1] !== curr[1]) return rem[1] > curr[1];
  return rem[2] > curr[2];
}

function pickPlatformReleaseUrl(
  htmlUrl: string,
  assets: ReadonlyArray<{ name: string; browser_download_url: string }> | undefined,
  platform: HostPlatformCode,
): string {
  const fallback = htmlUrl.startsWith(APP_CFG.allowedExternalUrlPrefix)
    ? htmlUrl
    : HELLE_RELEASES_URL;
  if (!assets || assets.length === 0) return fallback;

  if (platform === HOST_PLATFORM_CODES.WINDOWS) {
    const winAsset = assets.find(
      (a) =>
        a.browser_download_url.startsWith(APP_CFG.allowedExternalUrlPrefix) &&
        /\.(msi|exe)$/i.test(a.name),
    );
    if (winAsset) return winAsset.browser_download_url;
  } else if (platform === HOST_PLATFORM_CODES.MACOS) {
    const macAsset = assets.find(
      (a) =>
        a.browser_download_url.startsWith(APP_CFG.allowedExternalUrlPrefix) &&
        /macOS.*\.zip$/i.test(a.name),
    );
    if (macAsset) return macAsset.browser_download_url;
  }

  return fallback;
}

export async function checkForHelleUpdate(options?: {
  currentVersion?: string;
  apiUrl?: string;
  platform?: HostPlatformCode;
  signal?: AbortSignal;
}): Promise<HelleUpdateReport> {
  const currentVersion = normalizeVersionTag(options?.currentVersion ?? HELLE_APP_VERSION);
  const apiUrl = options?.apiUrl ?? HELLE_LATEST_RELEASE_API_URL;
  const platform = options?.platform ?? detectHostPlatform();

  if (typeof fetch === "undefined") {
    return {
      status: UPDATE_STATUS_CODES.ERROR,
      currentVersion,
      latestVersion: currentVersion,
      releaseUrl: HELLE_RELEASES_URL,
    };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), APP_CFG.updateCheckTimeoutMs);
  const onCallerAbort = (): void => controller.abort();
  options?.signal?.addEventListener("abort", onCallerAbort);

  try {
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    });

    if (response.status === 404) {
      return {
        status: UPDATE_STATUS_CODES.UP_TO_DATE,
        currentVersion,
        latestVersion: currentVersion,
        releaseUrl: HELLE_RELEASES_URL,
      };
    }

    if (!response.ok) {
      return {
        status: UPDATE_STATUS_CODES.ERROR,
        currentVersion,
        latestVersion: currentVersion,
        releaseUrl: HELLE_RELEASES_URL,
      };
    }

    const rawJson: unknown = await response.json();
    const parsed = GitHubLatestReleaseSchema.safeParse(rawJson);
    if (!parsed.success) {
      return {
        status: UPDATE_STATUS_CODES.ERROR,
        currentVersion,
        latestVersion: currentVersion,
        releaseUrl: HELLE_RELEASES_URL,
      };
    }

    const remoteClean = normalizeVersionTag(parsed.data.tag_name);
    const isNewer =
      !parsed.data.draft &&
      !parsed.data.prerelease &&
      isRemoteVersionNewer(currentVersion, remoteClean);
    const safeReleaseUrl = isNewer
      ? pickPlatformReleaseUrl(parsed.data.html_url, parsed.data.assets, platform)
      : parsed.data.html_url.startsWith(APP_CFG.allowedExternalUrlPrefix)
        ? parsed.data.html_url
        : HELLE_RELEASES_URL;

    return {
      status: isNewer ? UPDATE_STATUS_CODES.AVAILABLE : UPDATE_STATUS_CODES.UP_TO_DATE,
      currentVersion,
      latestVersion: isNewer ? remoteClean : currentVersion,
      releaseUrl: safeReleaseUrl,
    };
  } catch {
    return {
      status: UPDATE_STATUS_CODES.ERROR,
      currentVersion,
      latestVersion: currentVersion,
      releaseUrl: HELLE_RELEASES_URL,
    };
  } finally {
    clearTimeout(timer);
    options?.signal?.removeEventListener("abort", onCallerAbort);
  }
}

export function openExternalReleaseUrl(url?: string): void {
  const safeUrl =
    url && url.startsWith(APP_CFG.allowedExternalUrlPrefix) ? url : HELLE_RELEASES_URL;
  if (postNativeBridgeCommand("openExternalUrl", { url: safeUrl })) {
    return;
  }
  if (typeof window !== "undefined") {
    window.open(safeUrl, "_blank", "noopener,noreferrer");
  }
}
