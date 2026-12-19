import {
  ADJECTIVE_BY_LOWER_SURFACE,
  ALL_DERIVED_VERBS,
  AUXILIARY_AND_MODAL_FORMS,
  COMPOUND_MORPHEME_STEMS,
  DERIVED_VERBS_BY_SURFACE,
  formatPartizipWithGeWedge,
  NOUN_BY_LOWER_SURFACE,
  PREFIX_BY_RAW,
  SEPARABLE_PARTICLES,
  SUBORDINATING_CONJUNCTIONS,
  VERB_ROOT_BY_ID,
  VERB_ROOTS,
  type GrammaticalGender,
} from "@helle/corpus";
import { BRACKET_KIND_CODES, type BracketKindCode } from "@helle/i18n";

const MIN_COMPOUND_WORD_LEN = 9;
const MIN_MORPHEME_STEM_LEN = 3;
const FUGEN_S_LOOKAHEAD_LEN = 3;
const MAX_V2_SEARCH_INDEX = 3;

const SORTED_COMPOUND_MORPHEMES: readonly string[] = [
  ...new Set([...COMPOUND_MORPHEME_STEMS, ...VERB_ROOTS.map((r) => r.root.replace(/en$/, ""))]),
]
  .filter((m) => m.length >= MIN_MORPHEME_STEM_LEN)
  .sort((a, b) => b.length - a.length);

const CORE_FUNCTION_WORDS: ReadonlySet<string> = new Set([
  "ich",
  "du",
  "er",
  "sie",
  "es",
  "wir",
  "ihr",
  "mich",
  "dich",
  "sich",
  "mir",
  "dir",
  "ihm",
  "uns",
  "ihnen",
  "mein",
  "meine",
  "meinen",
  "meinem",
  "dein",
  "deine",
  "ihre",
  "ihren",
  "sein",
  "seine",
  "der",
  "die",
  "das",
  "den",
  "dem",
  "des",
  "ein",
  "eine",
  "einen",
  "einem",
  "einer",
  "kein",
  "keine",
  "und",
  "aber",
  "oder",
  "denn",
  "nicht",
  "noch",
  "schon",
  "sehr",
  "auch",
  "hier",
  "dort",
  "heute",
  "morgen",
  "gestern",
  "jetzt",
  "sofort",
  "bitte",
  "im",
  "am",
  "zum",
  "zur",
  "vom",
  "beim",
  "ans",
  "ins",
  "in",
  "an",
  "auf",
  "aus",
  "mit",
  "nach",
  "von",
  "zu",
  "für",
  "über",
  "unter",
  "vor",
  "ohne",
  "um",
  ...AUXILIARY_AND_MODAL_FORMS,
  ...SUBORDINATING_CONJUNCTIONS,
  ...SEPARABLE_PARTICLES,
]);

export interface XRayTokenAnalysis {
  index: number;
  rawToken: string;
  cleanWord: string;
  segmentedDisplay: string;
  bricks: string[];
  predictedGender?: GrammaticalGender;
  matchedLexemeId?: string;
  isKnownOrFunctionWord: boolean;
  role: "V2_ANCHOR" | "CLOSING_BRACKET" | "SUBORDINATOR" | "COMPOUND_NOUN" | "NOUN" | "WORD";
}

export interface XRayBracketSpan {
  startIndex: number;
  endIndex: number;
  kindCode: BracketKindCode;
  startToken: string;
  endToken: string;
}

export interface XRaySentenceReport {
  original: string;
  tokens: XRayTokenAnalysis[];
  bracketSpan: XRayBracketSpan | null;
  knownCoveragePercent: number;
}

function splitCompoundBricks(word: string): string[] {
  const lower = word.toLowerCase();
  if (lower.length < MIN_COMPOUND_WORD_LEN) return [word];

  const exactNoun = NOUN_BY_LOWER_SURFACE.get(lower);
  if (exactNoun && exactNoun.bricks.length > 1) {
    return exactNoun.bricks.map((b) => b.segment);
  }

  const bricks: string[] = [];
  let cursor = 0;
  while (cursor < lower.length) {
    const slice = lower.slice(cursor);
    const hit = SORTED_COMPOUND_MORPHEMES.find((m) => slice.startsWith(m));
    if (hit) {
      let len = hit.length;
      if (slice.slice(len).startsWith("s") && cursor + len + FUGEN_S_LOOKAHEAD_LEN < lower.length) {
        len += 1;
      }
      const rawPiece = word.slice(cursor, cursor + len);
      bricks.push(rawPiece.charAt(0).toUpperCase() + rawPiece.slice(1));
      cursor += len;
    } else {
      bricks.push(word.slice(cursor));
      break;
    }
  }

  return bricks.length > 1 ? bricks : [word];
}

function predictNounGender(word: string): GrammaticalGender | undefined {
  const lower = word.toLowerCase();
  const exact = NOUN_BY_LOWER_SURFACE.get(lower);
  if (exact) return exact.gender;

  if (/(ung|heit|keit|schaft|tion|tät|ik|ei|karte|nummer|straße|bahn)$/.test(lower)) {
    return "DIE";
  }
  if (/(chen|lein|ment|um|tum|amt)$/.test(lower)) {
    return "DAS";
  }
  if (/(ismus|ling|ig|ich|or|vertrag|bericht|auszug|schluss)$/.test(lower)) {
    return "DER";
  }
  return undefined;
}

export function analyzeGermanSentence(
  sentence: string,
  knownLexemeIds: ReadonlySet<string> = new Set(),
): XRaySentenceReport {
  const rawTokens = sentence.trim().split(/\s+/).filter(Boolean);
  if (rawTokens.length === 0) {
    return { original: sentence, tokens: [], bracketSpan: null, knownCoveragePercent: 100 };
  }

  const tokens: XRayTokenAnalysis[] = rawTokens.map((rawToken, index) => {
    const cleanWord = rawToken.replace(/^[„"'(]+|[.,!?;:“"')]+$/g, "");
    const lower = cleanWord.toLowerCase();
    const isCapitalizedMidSentence =
      index > 0 && /^[A-ZÄÖÜ]/.test(cleanWord) && cleanWord !== "Sie" && cleanWord !== "Ihnen";
    const isCapitalizedStartNoun = index === 0 && NOUN_BY_LOWER_SURFACE.has(lower);

    const bricks =
      isCapitalizedMidSentence || isCapitalizedStartNoun
        ? splitCompoundBricks(cleanWord)
        : [cleanWord];
    const predictedGender =
      isCapitalizedMidSentence || isCapitalizedStartNoun ? predictNounGender(cleanWord) : undefined;

    const matchedVerb = DERIVED_VERBS_BY_SURFACE.get(lower)?.[0];
    const matchedNoun = NOUN_BY_LOWER_SURFACE.get(lower);
    const matchedAdj = ADJECTIVE_BY_LOWER_SURFACE.get(lower);
    const matchedLexemeId = matchedVerb?.id ?? matchedNoun?.id ?? matchedAdj?.id;

    let segmentedDisplay = bricks.length > 1 ? bricks.join("·") : cleanWord;
    if (matchedVerb) {
      segmentedDisplay =
        matchedVerb.partizipII.toLowerCase() === lower
          ? formatPartizipWithGeWedge(
              matchedVerb.partizipII,
              matchedVerb.separability,
              matchedVerb.prefix,
              matchedVerb.stressedSyllableIndex,
            )
          : matchedVerb.syllables;
    } else if (matchedNoun) {
      segmentedDisplay = matchedNoun.syllables;
    } else if (matchedAdj) {
      segmentedDisplay = matchedAdj.syllables;
    }

    const matchesKnownRoot = VERB_ROOTS.some((r) =>
      lower.startsWith(r.presentDuStem.toLowerCase()),
    );
    const isKnownOrFunctionWord =
      CORE_FUNCTION_WORDS.has(lower) ||
      (matchedLexemeId !== undefined && knownLexemeIds.has(matchedLexemeId)) ||
      (knownLexemeIds.size === 0 && (matchedLexemeId !== undefined || matchesKnownRoot));

    return {
      index,
      rawToken,
      cleanWord,
      segmentedDisplay,
      bricks,
      ...(predictedGender ? { predictedGender } : {}),
      ...(matchedLexemeId ? { matchedLexemeId } : {}),
      isKnownOrFunctionWord,
      role: bricks.length > 1 ? "COMPOUND_NOUN" : predictedGender ? "NOUN" : "WORD",
    };
  });

  let bracketSpan: XRayBracketSpan | null = null;

  // Check subordinate clause magnet (weil / dass / obwohl ... final verb)
  const subIdx = tokens.findIndex((t) => SUBORDINATING_CONJUNCTIONS.has(t.cleanWord.toLowerCase()));
  const lastToken = tokens[tokens.length - 1];
  if (subIdx >= 0 && lastToken && tokens.length - 1 > subIdx + 1) {
    const subTok = tokens[subIdx];
    if (subTok) {
      subTok.role = "SUBORDINATOR";
      lastToken.role = "CLOSING_BRACKET";
      bracketSpan = {
        startIndex: subIdx,
        endIndex: tokens.length - 1,
        kindCode: BRACKET_KIND_CODES.NEBENSATZ,
        startToken: subTok.cleanWord,
        endToken: lastToken.cleanWord,
      };
    }
  } else {
    let endIndex = -1;
    for (let i = tokens.length - 1; i >= 2; i--) {
      const tok = tokens[i];
      if (!tok) continue;
      const w = tok.cleanWord.toLowerCase();
      const isParticiple =
        /^(ge[a-zäöüß]+(t|en)|[a-zäöüß]+ge[a-zäöüß]+(t|en)|[a-zäöüß]+iert)$/.test(w) ||
        DERIVED_VERBS_BY_SURFACE.has(w);
      if (SEPARABLE_PARTICLES.has(w) || isParticiple) {
        endIndex = i;
        break;
      }
    }

    if (endIndex > 1) {
      const candidateIdx = tokens.findIndex(
        (t, idx) =>
          idx < endIndex &&
          idx <= MAX_V2_SEARCH_INDEX &&
          (AUXILIARY_AND_MODAL_FORMS.has(t.cleanWord.toLowerCase()) ||
            idx === 1 ||
            VERB_ROOTS.some((r) =>
              t.cleanWord.toLowerCase().startsWith(r.presentDuStem.toLowerCase()),
            )),
      );
      const startTok = candidateIdx >= 0 ? tokens[candidateIdx] : undefined;
      const endTok = tokens[endIndex];
      if (startTok && endTok) {
        startTok.role = "V2_ANCHOR";
        endTok.role = "CLOSING_BRACKET";
        const particleLower = endTok.cleanWord.toLowerCase();
        const isSepParticle = PREFIX_BY_RAW.has(`${particleLower}-`);
        if (isSepParticle) {
          const stemLower = startTok.cleanWord.toLowerCase().replace(/(st|t|en|e)$/, "");
          const splitVerb = ALL_DERIVED_VERBS.find((dv) => {
            if (dv.separability === "INSEPARABLE") return false;
            if (dv.prefix.toLowerCase().replace(/-$/, "") !== particleLower) return false;
            const root = VERB_ROOT_BY_ID.get(dv.rootId);
            if (!root) return false;
            const rootBase = root.root.toLowerCase().replace(/e?n$/, "");
            const duStem = root.presentDuStem.toLowerCase();
            return (
              (stemLower.length >= 2 && rootBase.startsWith(stemLower)) ||
              startTok.cleanWord.toLowerCase().startsWith(duStem)
            );
          });
          if (splitVerb) {
            startTok.matchedLexemeId ??= splitVerb.id;
            endTok.matchedLexemeId ??= splitVerb.id;
            startTok.isKnownOrFunctionWord = true;
            endTok.isKnownOrFunctionWord = true;
          }
        }
        bracketSpan = {
          startIndex: candidateIdx,
          endIndex,
          kindCode: isSepParticle
            ? BRACKET_KIND_CODES.SEPARABLE_V2
            : BRACKET_KIND_CODES.PERFEKT_OR_MODAL,
          startToken: startTok.cleanWord,
          endToken: endTok.cleanWord,
        };
      }
    }
  }

  const knownCount = tokens.filter((t) => t.isKnownOrFunctionWord).length;
  const knownCoveragePercent = Math.round((knownCount / tokens.length) * 100);

  return {
    original: sentence,
    tokens,
    bracketSpan,
    knownCoveragePercent,
  };
}
