import rawDefaults from "../../../shared/config/helle-defaults.json";
import rawIpcSchema from "../../../shared/schema/commands.json";

export const HELLE_DEFAULTS = rawDefaults;
export const HELLE_IPC_SCHEMA = rawIpcSchema;

export const HOST_PLATFORM_CODES = {
  MACOS: "macos",
  WINDOWS: "windows",
  WEB: "web",
} as const;

export type HostPlatformCode = (typeof HOST_PLATFORM_CODES)[keyof typeof HOST_PLATFORM_CODES];

export const AI_PROVIDER_CODES = {
  OFFLINE_COMPOSER: "OFFLINE_COMPOSER",
  LOCAL_OLLAMA: "LOCAL_OLLAMA",
  SYSTEM_CREDENTIAL_VAULT: "SYSTEM_CREDENTIAL_VAULT",
} as const;

export type AiProviderCode = (typeof AI_PROVIDER_CODES)[keyof typeof AI_PROVIDER_CODES];

/**
 * Explicit migration table preserving legacy v1.0-v1.5 snapshots that persisted "MACOS_KEYCHAIN".
 */
const LEGACY_AI_PROVIDER_MIGRATION: Readonly<Record<string, AiProviderCode>> = {
  OFFLINE_COMPOSER: AI_PROVIDER_CODES.OFFLINE_COMPOSER,
  LOCAL_OLLAMA: AI_PROVIDER_CODES.LOCAL_OLLAMA,
  SYSTEM_CREDENTIAL_VAULT: AI_PROVIDER_CODES.SYSTEM_CREDENTIAL_VAULT,
  MACOS_KEYCHAIN: AI_PROVIDER_CODES.SYSTEM_CREDENTIAL_VAULT,
};

export function normalizeAiProviderCode(raw: string | undefined): AiProviderCode {
  if (!raw) return AI_PROVIDER_CODES.OFFLINE_COMPOSER;
  return LEGACY_AI_PROVIDER_MIGRATION[raw] ?? AI_PROVIDER_CODES.OFFLINE_COMPOSER;
}
