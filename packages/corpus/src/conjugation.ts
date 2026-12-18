import type { Separability } from "./schemas";

export interface RootConjugationSpec {
  root: string;
  presentIch?: string;
  presentDuStem: string;
  presentErForm: string;
  praeteritumIch: string;
}

export interface ConjugatedTableRow {
  person: "ich" | "du" | "er/sie/es" | "wir";
  praesens: string;
  praeteritum: string;
  hasStemMutation: boolean;
}

function bareStem(infinitive: string): string {
  if (infinitive.endsWith("en")) return infinitive.slice(0, -2);
  if (infinitive.endsWith("n")) return infinitive.slice(0, -1);
  return infinitive;
}

function formatDuEnding(duStem: string): string {
  if (duStem === "weiß") return "weißt";
  if (/[sßzx]$/.test(duStem)) return `${duStem}t`;
  if (/[dt]$/.test(duStem) && !duStem.endsWith("hält") && !duStem.endsWith("läd")) {
    return `${duStem}est`;
  }
  return `${duStem}st`;
}

function formatPraetDu(praetIch: string): string {
  if (/[sßzx]$/.test(praetIch)) return `${praetIch}est`;
  if (/[dt]$/.test(praetIch)) return `${praetIch}est`;
  return `${praetIch}st`;
}

function formatPraetWir(praetIch: string): string {
  if (praetIch.endsWith("e")) return `${praetIch}n`;
  return `${praetIch}en`;
}

export function conjugateDerivedVerb(
  rootSpec: RootConjugationSpec,
  prefixRaw: string,
  separability: Separability,
  isSeparableVariant = separability === "SEPARABLE",
): ConjugatedTableRow[] {
  const pref = prefixRaw.replace(/-$/, "");
  const regularStem = bareStem(rootSpec.root);
  const ichBase = rootSpec.presentIch ?? `${regularStem}e`;
  const duBase = formatDuEnding(rootSpec.presentDuStem);
  const erBase = rootSpec.presentErForm;
  const wirBase = rootSpec.root;

  const praetIch = rootSpec.praeteritumIch;
  const praetDu = formatPraetDu(praetIch);
  const praetEr = praetIch;
  const praetWir = formatPraetWir(praetIch);

  const mutated = rootSpec.presentDuStem !== regularStem || rootSpec.presentIch !== undefined;

  const attach = (form: string): string =>
    isSeparableVariant ? `${form} ${pref}` : `${pref}${form}`;

  return [
    {
      person: "ich",
      praesens: `ich ${attach(ichBase)}`,
      praeteritum: `ich ${attach(praetIch)}`,
      hasStemMutation: rootSpec.presentIch !== undefined,
    },
    {
      person: "du",
      praesens: `du ${attach(duBase)}`,
      praeteritum: `du ${attach(praetDu)}`,
      hasStemMutation: mutated,
    },
    {
      person: "er/sie/es",
      praesens: `er/sie/es ${attach(erBase)}`,
      praeteritum: `er/sie/es ${attach(praetEr)}`,
      hasStemMutation: mutated,
    },
    {
      person: "wir",
      praesens: `wir ${attach(wirBase)}`,
      praeteritum: `wir ${attach(praetWir)}`,
      hasStemMutation: false,
    },
  ];
}
