import {
  GENDER_SUFFIX_RULES,
  NOUN_ENTRIES,
  PREFIX_ENTRIES,
  VERB_ROOTS,
  type GrammaticalGender,
} from "@helle/corpus";

export interface XRayTokenAnalysis {
  index: number;
  rawToken: string;
  cleanWord: string;
  segmentedDisplay: string;
  bricks: string[];
  predictedGender?: GrammaticalGender;
  genderReason?: string;
  matchedLexemeId?: string;
  role: "V2_ANCHOR" | "CLOSING_BRACKET" | "COMPOUND_NOUN" | "NOUN" | "WORD";
}

export interface XRaySentenceReport {
  original: string;
  tokens: XRayTokenAnalysis[];
  bracketSpan: { startIndex: number; endIndex: number; label: string } | null;
}

const KNOWN_MORPHEMES = [
  "kranken",
  "versicherung",
  "karte",
  "melde",
  "bescheinigung",
  "wohnung",
  "geber",
  "bestätigung",
  "steuer",
  "identifikation",
  "nummer",
  "jahres",
  "abschluss",
  "bericht",
  "prüfung",
  "leiter",
  "bürger",
  "finanz",
  "amt",
  "miet",
  "vertrag",
  "neben",
  "kosten",
  "voraus",
  "zahlung",
  "setzung",
  "zusammen",
  "hang",
  "verkehr",
  "schild",
  "bahn",
  "steig",
  "konto",
  "auszug",
  "rück",
  "stellung",
  "abrechnung",
  ...VERB_ROOTS.map((r) => r.root.replace(/en$/, "")),
];

const SEPARABLE_CLOSERS = new Set([
  "an",
  "ab",
  "auf",
  "aus",
  "ein",
  "mit",
  "vor",
  "nach",
  "zu",
  "um",
  "los",
  "zurück",
  "vorbei",
  "weiter",
  "hin",
  "statt",
  "infrage",
  "bescheid",
]);

const AUX_AND_MODALS = new Set([
  "habe",
  "hast",
  "hat",
  "haben",
  "bin",
  "bist",
  "ist",
  "sind",
  "kann",
  "können",
  "muss",
  "müssen",
  "darf",
  "dürfen",
  "will",
  "wollen",
  "soll",
  "sollen",
  "werde",
  "wird",
  "werden",
]);

function splitCompoundBricks(word: string): string[] {
  const lower = word.toLowerCase();
  if (lower.length < 9) return [word];

  const existing = NOUN_ENTRIES.find((n) => n.noun.toLowerCase() === lower);
  if (existing && existing.bricks.length > 1) {
    return existing.bricks.map((b) => b.segment);
  }

  const sortedMorphemes = [...new Set(KNOWN_MORPHEMES)]
    .filter((m) => m.length >= 3)
    .sort((a, b) => b.length - a.length);

  const bricks: string[] = [];
  let cursor = 0;
  while (cursor < lower.length) {
    const slice = lower.slice(cursor);
    const hit = sortedMorphemes.find((m) => slice.startsWith(m));
    if (hit) {
      let len = hit.length;
      if (slice.slice(len).startsWith("s") && cursor + len + 3 < lower.length) {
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

function predictNounGender(word: string): { gender: GrammaticalGender; reason: string } | null {
  const lower = word.toLowerCase();
  const exact = NOUN_ENTRIES.find((n) => n.noun.toLowerCase() === lower);
  if (exact) {
    return { gender: exact.gender, reason: `${exact.article} ${exact.noun}` };
  }

  const checks: Array<{ test: RegExp; gender: GrammaticalGender; label: string }> = [
    {
      test: /(ung|heit|keit|schaft|tion|tät|ik|ei)$/,
      gender: "DIE",
      label: `Suffix -> die (${GENDER_SUFFIX_RULES[0]?.reliabilityPercent ?? 100}%)`,
    },
    { test: /(chen|lein|ment|um|tum)$/, gender: "DAS", label: "Suffix -> das (98-100%)" },
    { test: /(ismus|ling|ig|ich|or)$/, gender: "DER", label: "Suffix -> der (96-100%)" },
    { test: /amt$/, gender: "DAS", label: "Grundwort Amt -> das" },
    { test: /vertrag$/, gender: "DER", label: "Grundwort Vertrag -> der" },
    { test: /(karte|nummer|straße|bahn)$/, gender: "DIE", label: "Grundwort -> die" },
  ];

  for (const c of checks) {
    if (c.test.test(lower)) {
      return { gender: c.gender, reason: c.label };
    }
  }
  return null;
}

export function analyzeGermanSentence(sentence: string): XRaySentenceReport {
  const rawTokens = sentence.trim().split(/\s+/).filter(Boolean);
  const allDerivs = VERB_ROOTS.flatMap((r) => r.derivatives);

  const tokens: XRayTokenAnalysis[] = rawTokens.map((rawToken, index) => {
    const cleanWord = rawToken.replace(/^[„"'(]+|[.,!?;:“"')]+$/g, "");
    const lower = cleanWord.toLowerCase();
    const isCapitalizedMidSentence =
      index > 0 && /^[A-ZÄÖÜ]/.test(cleanWord) && cleanWord !== "Sie" && cleanWord !== "Ihnen";
    const isCapitalizedStartNoun =
      index === 0 && NOUN_ENTRIES.some((n) => n.noun.toLowerCase() === lower);

    const bricks =
      isCapitalizedMidSentence || isCapitalizedStartNoun
        ? splitCompoundBricks(cleanWord)
        : [cleanWord];
    const genderGuess =
      isCapitalizedMidSentence || isCapitalizedStartNoun ? predictNounGender(cleanWord) : null;

    const matchedVerb = allDerivs.find(
      (d) => d.verb.toLowerCase() === lower || d.partizipII.toLowerCase() === lower,
    );
    const matchedNoun = NOUN_ENTRIES.find((n) => n.noun.toLowerCase() === lower);

    let segmentedDisplay = bricks.length > 1 ? bricks.join("·") : cleanWord;
    if (matchedVerb) {
      segmentedDisplay =
        matchedVerb.partizipII.toLowerCase() === lower
          ? matchedVerb.partizipII.replace(/ge/, "·ge·").replace(/^·/, "")
          : matchedVerb.syllables;
    } else if (matchedNoun) {
      segmentedDisplay = matchedNoun.syllables;
    }

    return {
      index,
      rawToken,
      cleanWord,
      segmentedDisplay,
      bricks,
      predictedGender: genderGuess?.gender,
      genderReason: genderGuess?.reason,
      matchedLexemeId: matchedVerb?.id ?? matchedNoun?.id,
      role: bricks.length > 1 ? "COMPOUND_NOUN" : genderGuess ? "NOUN" : "WORD",
    };
  });

  // Detect Satzklammer span (Position 1/2 conjugated verb/auxiliary -> final particle or Partizip II)
  let endIndex = -1;
  let startIndex = -1;
  let bracketLabel = "";

  for (let i = tokens.length - 1; i >= 2; i--) {
    const w = tokens[i]!.cleanWord.toLowerCase();
    const isParticiple = /^(ge[a-zäöüß]+(t|en)|[a-zäöüß]+ge[a-zäöüß]+(t|en)|[a-zäöüß]+iert)$/.test(
      w,
    );
    if (SEPARABLE_CLOSERS.has(w) || isParticiple) {
      endIndex = i;
      break;
    }
  }

  if (endIndex > 1) {
    const candidateIdx = tokens.findIndex(
      (t, idx) =>
        idx < endIndex &&
        idx <= 3 &&
        (AUX_AND_MODALS.has(t.cleanWord.toLowerCase()) ||
          idx === 1 ||
          VERB_ROOTS.some((r) =>
            t.cleanWord.toLowerCase().startsWith(r.presentDuStem.toLowerCase()),
          )),
    );
    if (candidateIdx >= 0) {
      startIndex = candidateIdx;
      const pfxDef = PREFIX_ENTRIES.find(
        (p) => p.prefix.replace("-", "") === tokens[endIndex]!.cleanWord.toLowerCase(),
      );
      tokens[startIndex]!.role = "V2_ANCHOR";
      tokens[endIndex]!.role = "CLOSING_BRACKET";
      bracketLabel = pfxDef
        ? `Satzklammer : ${tokens[startIndex]!.cleanWord} ... ${tokens[endIndex]!.cleanWord}`
        : `Perfekt / Modal Klammer : ${tokens[startIndex]!.cleanWord} ... ${tokens[endIndex]!.cleanWord}`;
    }
  }

  return {
    original: sentence,
    tokens,
    bracketSpan:
      startIndex >= 0 && endIndex > startIndex
        ? { startIndex, endIndex, label: bracketLabel }
        : null,
  };
}
