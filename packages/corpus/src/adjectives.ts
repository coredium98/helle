import type { AdjectiveEntry } from "./schemas";

export const ADJECTIVE_ENTRIES: AdjectiveEntry[] = [
  {
    id: "lex_adj_aktuell_01",
    lemma: "aktuell",
    syllables: "ak·tu·ell",
    cefr: "A2",
    frequencyRank: 155,
    meaning: { fr: "actuel, à jour, récent", en: "current / up-to-date" },
    antonym: "veraltet",
    falseFriendAlert: {
      fr: "Comme en français 'actuel' (à jour), mais faux-ami avec l'anglais 'actual' (réel = eigentlich / tatsächlich).",
      en: "False friend: aktuell means 'current / up-to-date', never 'actual / real' (tatsächlich / eigentlich).",
    },
    berlinExample: {
      de: "Bitte laden Sie die aktuelle Version des Formulars herunter.",
      translation: {
        fr: "Veuillez télécharger la version actuelle du formulaire.",
        en: "Please download the current version of the form.",
      },
    },
  },
  {
    id: "lex_adj_eventuell_01",
    lemma: "eventuell",
    syllables: "e·ven·tu·ell",
    cefr: "B1",
    frequencyRank: 245,
    meaning: { fr: "éventuellement, peut-être", en: "possibly / perhaps" },
    antonym: "sicher",
    falseFriendAlert: {
      fr: "Sens identique au français 'éventuellement' (peut-être), jamais l'anglais 'eventually' (finalement = schließlich).",
      en: "False friend: eventuell means 'possibly / maybe', never 'in the end' (schließlich).",
    },
    berlinExample: {
      de: "Ich komme heute Abend eventuell zehn Minuten später.",
      translation: {
        fr: "J'arriverai peut-être dix minutes plus tard ce soir.",
        en: "I might arrive ten minutes later tonight.",
      },
    },
  },
  {
    id: "lex_adj_sensibel_01",
    lemma: "sensibel",
    syllables: "sen·si·bel",
    cefr: "B2",
    frequencyRank: 470,
    meaning: { fr: "sensible, confidentiel (données)", en: "sensitive / confidential" },
    falseFriendAlert: {
      fr: "Désigne ce qui est sensible ou confidentiel (sensible Daten), pas l'anglais 'sensible' (raisonnable = vernünftig).",
      en: "False friend: sensibel means 'sensitive', never 'reasonable' (which is vernünftig).",
    },
    berlinExample: {
      de: "Im Prüfungsbericht behandeln wir hochgradig sensible Finanzdaten.",
      translation: {
        fr: "Dans le rapport d'audit, nous traitons des données financières hautement sensibles.",
        en: "In the audit report we handle highly sensitive financial data.",
      },
    },
  },
  {
    id: "lex_adj_zustaendig_01",
    lemma: "zuständig",
    syllables: "zu·stän·dig",
    cefr: "B1",
    frequencyRank: 315,
    meaning: {
      fr: "compétent, responsable (service ou personne)",
      en: "in charge / responsible (for)",
    },
    berlinExample: {
      de: "Welches Finanzamt ist in Berlin für meinen Bezirk zuständig?",
      translation: {
        fr: "Quel centre des impôts est compétent pour mon arrondissement à Berlin ?",
        en: "Which tax office in Berlin is responsible for my district?",
      },
    },
  },
  {
    id: "lex_adj_verfuegbar_01",
    lemma: "verfügbar",
    syllables: "ver·füg·bar",
    cefr: "B1",
    frequencyRank: 290,
    meaning: { fr: "disponible", en: "available" },
    antonym: "belegt",
    berlinExample: {
      de: "Die Wohnung in Prenzlauer Berg ist ab dem ersten Oktober verfügbar.",
      translation: {
        fr: "L'appartement à Prenzlauer Berg est disponible à partir du 1er octobre.",
        en: "The apartment in Prenzlauer Berg is available starting October 1st.",
      },
    },
  },
  {
    id: "lex_adj_puenktlich_01",
    lemma: "pünktlich",
    syllables: "pünkt·lich",
    cefr: "A1",
    frequencyRank: 190,
    meaning: { fr: "ponctuel, à l'heure", en: "on time / punctual" },
    antonym: "verspätet",
    berlinExample: {
      de: "Die U-Bahn fährt heute überraschend pünktlich.",
      translation: {
        fr: "Le métro roule étonnamment à l'heure aujourd'hui.",
        en: "The U-Bahn is running surprisingly on time today.",
      },
    },
  },
  {
    id: "lex_adj_verbindlich_01",
    lemma: "verbindlich",
    syllables: "ver·bind·lich",
    cefr: "B2",
    frequencyRank: 520,
    meaning: { fr: "ferme, contraignant, officiel", en: "legally binding / firm" },
    antonym: "unverbindlich",
    berlinExample: {
      de: "Bitte bestätigen Sie die Zusage bis Mittwoch verbindlich.",
      translation: {
        fr: "Veuillez confirmer fermement votre accord d'ici mercredi.",
        en: "Please confirm your acceptance as binding by Wednesday.",
      },
    },
  },
  {
    id: "lex_adj_erforderlich_01",
    lemma: "erforderlich",
    syllables: "er·for·der·lich",
    cefr: "B2",
    frequencyRank: 365,
    meaning: { fr: "requis, nécessaire", en: "required / necessary" },
    berlinExample: {
      de: "Für die Anmeldung sind nur zwei Unterlagen erforderlich.",
      translation: {
        fr: "Seules deux pièces sont requises pour l'inscription.",
        en: "Only two documents are required for registration.",
      },
    },
  },
  {
    id: "lex_adj_wesentlich_01",
    lemma: "wesentlich",
    syllables: "we·sent·lich",
    cefr: "C1",
    frequencyRank: 275,
    meaning: {
      fr: "significatif, essentiel (seuil de matérialité en audit)",
      en: "material / essential",
    },
    antonym: "unwesentlich",
    berlinExample: {
      de: "Die Abweichung im Abschluss ist nach unserer Einschätzung nicht wesentlich.",
      translation: {
        fr: "L'écart dans les états financiers n'est pas significatif selon notre évaluation.",
        en: "The variance in the financial statements is not material in our judgment.",
      },
    },
  },
  {
    id: "lex_adj_fristgerecht_01",
    lemma: "fristgerecht",
    syllables: "frist·ge·recht",
    cefr: "C1",
    frequencyRank: 690,
    meaning: { fr: "dans les délais impartis", en: "within the statutory deadline" },
    berlinExample: {
      de: "Wir haben alle Steuererklärungen fristgerecht eingereicht.",
      translation: {
        fr: "Nous avons déposé toutes les déclarations fiscales dans les délais.",
        en: "We filed all tax returns within the deadline.",
      },
    },
  },
];
