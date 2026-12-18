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
  praesensForm: string;
  praeteritumForm: string;
  hasStemMutation: boolean;
}

export function stripPrefixHyphen(prefixRaw: string): string {
  return prefixRaw.replace(/-$/, "");
}

function bareStem(infinitive: string): string {
  if (infinitive.endsWith("en")) return infinitive.slice(0, -2);
  if (infinitive.endsWith("n")) return infinitive.slice(0, -1);
  return infinitive;
}

export function formatPresentDuForm(duStem: string): string {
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
  const pref = stripPrefixHyphen(prefixRaw);
  const regularStem = bareStem(rootSpec.root);
  const ichBase = rootSpec.presentIch ?? `${regularStem}e`;
  const duBase = formatPresentDuForm(rootSpec.presentDuStem);
  const erBase = rootSpec.presentErForm;
  const wirBase = rootSpec.root;

  const praetIch = rootSpec.praeteritumIch;
  const praetDu = formatPraetDu(praetIch);
  const praetEr = praetIch;
  const praetWir = formatPraetWir(praetIch);

  const mutated = rootSpec.presentDuStem !== regularStem || rootSpec.presentIch !== undefined;

  const attach = (form: string): string =>
    isSeparableVariant ? `${form} ${pref}` : `${pref}${form}`;

  const ichPres = attach(ichBase);
  const ichPraet = attach(praetIch);
  const duPres = attach(duBase);
  const duPraet = attach(praetDu);
  const erPres = attach(erBase);
  const erPraet = attach(praetEr);
  const wirPres = attach(wirBase);
  const wirPraet = attach(praetWir);

  return [
    {
      person: "ich",
      praesens: `ich ${ichPres}`,
      praeteritum: `ich ${ichPraet}`,
      praesensForm: ichPres,
      praeteritumForm: ichPraet,
      hasStemMutation: rootSpec.presentIch !== undefined,
    },
    {
      person: "du",
      praesens: `du ${duPres}`,
      praeteritum: `du ${duPraet}`,
      praesensForm: duPres,
      praeteritumForm: duPraet,
      hasStemMutation: mutated,
    },
    {
      person: "er/sie/es",
      praesens: `er/sie/es ${erPres}`,
      praeteritum: `er/sie/es ${erPraet}`,
      praesensForm: erPres,
      praeteritumForm: erPraet,
      hasStemMutation: mutated,
    },
    {
      person: "wir",
      praesens: `wir ${wirPres}`,
      praeteritum: `wir ${wirPraet}`,
      praesensForm: wirPres,
      praeteritumForm: wirPraet,
      hasStemMutation: false,
    },
  ];
}
