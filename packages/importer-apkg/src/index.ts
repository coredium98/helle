import { strFromU8, unzipSync } from "fflate";
import { z } from "zod";
import { GENDER_SUFFIX_RULES, NOUN_BY_LOWER_SURFACE, type GrammaticalGender } from "@helle/corpus";

export type GenderValidationCode =
  | "GENDER_VALID_CORPUS"
  | "GENDER_VALID_SUFFIX"
  | "GENDER_UNVERIFIED_PASS"
  | "GENDER_CORPUS_MISMATCH"
  | "GENDER_SUFFIX_MISMATCH";

export interface NounGenderValidationResult {
  isValid: boolean;
  code: GenderValidationCode;
  claimedArticle: "der" | "die" | "das";
  expectedArticle?: "der" | "die" | "das";
  noun: string;
}

export interface ImportedApkgAudioAsset {
  archiveKey: string;
  originalFilename: string;
  lemmaGuess: string;
  byteLength: number;
}

export interface ImportedApkgCardCandidate {
  front: string;
  back: string;
  audioFilename?: string;
}

export interface ApkgImportAuditReport {
  collectionFormat: "anki21b" | "anki21" | "anki2" | "json-cards" | "unknown";
  acceptedCards: ImportedApkgCardCandidate[];
  rejectedGenderCards: Array<{
    card: ImportedApkgCardCandidate;
    validation: NounGenderValidationResult;
  }>;
  audioAssets: ImportedApkgAudioAsset[];
}

const MediaManifestSchema = z.record(z.string(), z.string());

const ARTICLE_TO_GENDER: Record<"der" | "die" | "das", GrammaticalGender> = {
  der: "DER",
  die: "DIE",
  das: "DAS",
};

const GENDER_TO_ARTICLE: Record<GrammaticalGender, "der" | "die" | "das"> = {
  DER: "der",
  DIE: "die",
  DAS: "das",
};

const DETERMINISTIC_SUFFIX_CHECKS: ReadonlyArray<{
  pattern: RegExp;
  gender: GrammaticalGender;
  ruleId: string;
}> = [
  { pattern: /(ung|heit|keit|schaft|tion|tät)$/i, gender: "DIE", ruleId: "sfx_ung_die" },
  { pattern: /(chen|lein)$/i, gender: "DAS", ruleId: "sfx_chen_lein_das" },
  { pattern: /(ismus|ling)$/i, gender: "DER", ruleId: "sfx_ismus_ling_der" },
];

export function validateGermanNounGender(
  rawArticle: string,
  rawNoun: string,
): NounGenderValidationResult {
  const claimed = rawArticle.trim().toLowerCase();
  if (claimed !== "der" && claimed !== "die" && claimed !== "das") {
    return {
      isValid: true,
      code: "GENDER_UNVERIFIED_PASS",
      claimedArticle: "das",
      noun: rawNoun.trim(),
    };
  }

  const cleanNoun = rawNoun.trim().replace(/[.,!?;:]+$/g, "");
  const lowerNoun = cleanNoun.toLowerCase();
  const claimedGender = ARTICLE_TO_GENDER[claimed];

  const exactCorpus = NOUN_BY_LOWER_SURFACE.get(lowerNoun);
  if (exactCorpus) {
    if (exactCorpus.gender === claimedGender) {
      return {
        isValid: true,
        code: "GENDER_VALID_CORPUS",
        claimedArticle: claimed,
        expectedArticle: exactCorpus.article,
        noun: cleanNoun,
      };
    }
    return {
      isValid: false,
      code: "GENDER_CORPUS_MISMATCH",
      claimedArticle: claimed,
      expectedArticle: exactCorpus.article,
      noun: cleanNoun,
    };
  }

  for (const check of DETERMINISTIC_SUFFIX_CHECKS) {
    const rule = GENDER_SUFFIX_RULES.find((r) => r.id === check.ruleId);
    if (rule && rule.reliabilityPercent === 100 && check.pattern.test(lowerNoun)) {
      const expectedArticle = GENDER_TO_ARTICLE[check.gender];
      if (check.gender === claimedGender) {
        return {
          isValid: true,
          code: "GENDER_VALID_SUFFIX",
          claimedArticle: claimed,
          expectedArticle,
          noun: cleanNoun,
        };
      }
      return {
        isValid: false,
        code: "GENDER_SUFFIX_MISMATCH",
        claimedArticle: claimed,
        expectedArticle,
        noun: cleanNoun,
      };
    }
  }

  return {
    isValid: true,
    code: "GENDER_UNVERIFIED_PASS",
    claimedArticle: claimed,
    noun: cleanNoun,
  };
}

function extractNotePairsFromPayload(rawText: string): ImportedApkgCardCandidate[] {
  const candidates: ImportedApkgCardCandidate[] = [];
  const lines = rawText
    .split(/[\r\n]+/)
    .map((l) => l.trim())
    .filter((l) => l.length >= 3);

  for (const line of lines) {
    const parts = line.includes("\u001f") ? line.split("\u001f") : line.split("\t");
    const rawFront = parts[0]?.replace(/<[^>]+>/g, "").trim() ?? "";
    const rawBack = parts[1]?.replace(/<[^>]+>/g, "").trim() ?? "";
    if (!rawFront) continue;
    const soundMatch = line.match(/\[sound:([^\]]+\.(?:wav|mp3|m4a))\]/i);
    const frontClean = rawFront.replace(/\[sound:[^\]]+\]/gi, "").trim();
    if (!frontClean) continue;
    candidates.push({
      front: frontClean,
      back: rawBack,
      ...(soundMatch?.[1] ? { audioFilename: soundMatch[1] } : {}),
    });
  }
  return candidates;
}

export function inspectAndValidateApkgArchive(archiveBytes: Uint8Array): ApkgImportAuditReport {
  const files = unzipSync(archiveBytes);
  const collectionFormat: ApkgImportAuditReport["collectionFormat"] = files["collection.anki21b"]
    ? "anki21b"
    : files["collection.anki21"]
      ? "anki21"
      : files["collection.anki2"]
        ? "anki2"
        : files["cards.tsv"] || files["notes.tsv"]
          ? "json-cards"
          : "unknown";

  const audioAssets: ImportedApkgAudioAsset[] = [];
  const mediaBytes = files["media"];
  if (mediaBytes) {
    try {
      const parsed = MediaManifestSchema.safeParse(JSON.parse(strFromU8(mediaBytes)));
      if (parsed.success) {
        for (const [archiveKey, originalFilename] of Object.entries(parsed.data)) {
          if (!/\.(wav|mp3|m4a|ogg)$/i.test(originalFilename)) continue;
          const payload = files[archiveKey];
          const stem = originalFilename
            .replace(/\.(wav|mp3|m4a|ogg)$/i, "")
            .replace(/^(de_|pronunciation_|audio_)/i, "");
          audioAssets.push({
            archiveKey,
            originalFilename,
            lemmaGuess: stem,
            byteLength: payload ? payload.byteLength : 0,
          });
        }
      }
    } catch {
      // Ignore binary/zstd-compressed media manifests and fall back safely
    }
  }

  let extractedCandidates: ImportedApkgCardCandidate[] = [];
  const textPayload =
    files["notes.tsv"] ??
    files["cards.tsv"] ??
    files["collection.anki21"] ??
    files["collection.anki2"];
  if (textPayload) {
    const decoded = strFromU8(textPayload, true);
    extractedCandidates = extractNotePairsFromPayload(decoded);
  }

  const acceptedCards: ImportedApkgCardCandidate[] = [];
  const rejectedGenderCards: ApkgImportAuditReport["rejectedGenderCards"] = [];

  for (const card of extractedCandidates) {
    const nounMatch = card.front.match(/^(der|die|das)\s+([A-ZÄÖÜ][a-zäöüß-]{2,})$/i);
    if (nounMatch?.[1] && nounMatch[2]) {
      const check = validateGermanNounGender(nounMatch[1], nounMatch[2]);
      if (!check.isValid) {
        rejectedGenderCards.push({ card, validation: check });
        continue;
      }
    }
    acceptedCards.push(card);
  }

  return {
    collectionFormat,
    acceptedCards,
    rejectedGenderCards,
    audioAssets,
  };
}
