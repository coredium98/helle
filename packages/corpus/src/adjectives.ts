import type { AdjectiveEntry } from "./schemas";

export const ADJECTIVE_ENTRIES: AdjectiveEntry[] = [
  {
    id: "lex_adj_aktuell_01",
    lemma: "aktuell",
    syllables: "ak·tu·ell",
    cefr: "A2",
    frequencyRank: 155,
    meaning: { fr: "actuel, à jour, d'actualité", en: "current / up-to-date" },
    antonym: "veraltet",
    l1Bridge: {
      fr: "Allié direct du français québécois : « aktuell » correspond à « actuel / à jour » (et comme adverbe à « présentement »).",
      en: "Think of news 'actualities / current affairs': 'aktuell' as an adverb means 'currently / right now'.",
    },
    falseFriendAlert: {
      en: "Major US false friend: 'aktuell' means 'current / up-to-date', NEVER English 'actual / real' (= eigentlich / tatsächlich).",
    },
    berlinExample: {
      de: "Bitte laden Sie die aktuelle Version des Formulars herunter.",
      translation: {
        fr: "Veuillez télécharger la version à jour du formulaire.",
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
    meaning: { fr: "peut-être, le cas échéant", en: "possibly / perhaps" },
    antonym: "sicher",
    l1Bridge: {
      fr: "Exprime uniquement une hypothèse (« peut-être »), comme « une dépense éventuelle » en français soigné.",
      en: "Expresses uncertainty ('possibly / might'), shortened on German forms and emails to 'evtl.'",
    },
    falseFriendAlert: {
      fr: "Piège québécois fréquent : « eventuell » veut dire « peut-être », jamais « finalement / à la longue » comme l'anglicisme québécois « éventuellement ça a marché » (= schließlich).",
      en: "Major US false friend: 'eventuell' means 'possibly / maybe', NEVER 'eventually / in the end' (= schließlich / am Ende).",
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
    meaning: { fr: "sensible, délicat, confidentiel (données)", en: "sensitive / confidential" },
    l1Bridge: {
      fr: "Allié direct du français : même sens que « une personne sensible » ou « des données sensibles » (« sensible Daten »).",
      en: "Matches Latinate 'sensitive' ('sensible Daten' = confidential/sensitive data), whereas 'reasonable / sensible' is 'vernünftig'.",
    },
    falseFriendAlert: {
      en: "US false friend: 'sensibel' means 'sensitive', NEVER English 'sensible / practical' (= vernünftig).",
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
      fr: "attitré, responsable d'un dossier ou secteur",
      en: "in charge / having jurisdiction (for)",
    },
    l1Bridge: {
      fr: "Dérivé de « zu + stehen » : désigne le bureau ou la personne officiellement attitrée à ton dossier (« zuständig für + Accusatif »).",
      en: "Built on 'stand toward': identifies which agency or officer has official jurisdiction ('zuständig für + Accusative').",
    },
    berlinExample: {
      de: "Welches Finanzamt ist in Berlin für meinen Bezirk zuständig?",
      translation: {
        fr: "Quel bureau de l'impôt est attitré à mon arrondissement à Berlin ?",
        en: "Which tax office in Berlin has jurisdiction over my district?",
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
    l1Bridge: {
      fr: "Suffixe « -bar » = « -able / -ible » en français : ce dont on peut disposer (« zur Verfügung stehen »).",
      en: "Suffix '-bar' equals English '-able' ('at your disposal / available').",
    },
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
    meaning: { fr: "à l'heure, ponctuel", en: "on time / punctual" },
    antonym: "verspätet",
    l1Bridge: {
      fr: "De « der Punkt » (le point précis sur l'horloge) + « -lich » : arriver pile à l'heure.",
      en: "From 'der Punkt' (the exact point on the clock) + '-lich' ('-ly'): right on the dot.",
    },
    berlinExample: {
      de: "Die U-Bahn fährt heute überraschend pünktlich.",
      translation: {
        fr: "Le métro passe étonnamment à l'heure aujourd'hui.",
        en: "The subway is running surprisingly on time today.",
      },
    },
  },
  {
    id: "lex_adj_verbindlich_01",
    lemma: "verbindlich",
    syllables: "ver·bind·lich",
    cefr: "B2",
    frequencyRank: 520,
    meaning: { fr: "ferme, officiel, qui lie juridiquement", en: "legally binding / firm" },
    antonym: "unverbindlich",
    l1Bridge: {
      fr: "Racine « binden » (lier) : une offre « verbindlich » t'engage contractuellement ; « Vielen verbindlichen Dank » = merci infiniment.",
      en: "Direct cognate with English 'binding' (from 'binden' = bind): legally enforceable or firm commitment.",
    },
    berlinExample: {
      de: "Bitte bestätigen Sie die Zusage bis Mittwoch verbindlich.",
      translation: {
        fr: "Veuillez confirmer fermement votre acceptation d'ici mercredi.",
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
    meaning: { fr: "requis, exigé", en: "required / necessary" },
    l1Bridge: {
      fr: "De « erfordern » (exiger) : le mot standard sur tous les formulaires berlinois pour indiquer un champ ou document obligatoire.",
      en: "Built on 'fordern' (demand/require): standard German label for mandatory fields and required documents.",
    },
    berlinExample: {
      de: "Für die Anmeldung sind nur zwei Unterlagen erforderlich.",
      translation: {
        fr: "Seulement deux documents sont requis pour l'inscription d'adresse.",
        en: "Only two documents are required for address registration.",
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
      fr: "significatif, essentiel (seuil d'importance relative CPA)",
      en: "material / essential (CPA audit materiality)",
    },
    antonym: "unwesentlich",
    l1Bridge: {
      fr: "Repère CPA Québec : en audit financier allemand (IDW / ISA), « wesentlich » traduit exactement « significatif » et « die Wesentlichkeit » = l'importance relative !",
      en: "US CPA / GAAP bridge: in financial auditing, 'wesentlich' is the exact term for 'material' ('die Wesentlichkeit' = audit materiality).",
    },
    berlinExample: {
      de: "Die Abweichung im Abschluss ist nach unserer Einschätzung nicht wesentlich.",
      translation: {
        fr: "L'écart aux états financiers n'est pas significatif selon notre jugement professionnel.",
        en: "The misstatement in the financial statements is not material in our judgment.",
      },
    },
  },
  {
    id: "lex_adj_fristgerecht_01",
    lemma: "fristgerecht",
    syllables: "frist·ge·recht",
    cefr: "C1",
    frequencyRank: 690,
    meaning: { fr: "dans les délais prescrits", en: "on time / within the statutory deadline" },
    l1Bridge: {
      fr: "Composé de « die Frist » (l'échéance légale) + « gerecht » (conforme) : soumis avant la date limite officielle.",
      en: "Compound of 'die Frist' (deadline / notice period) + 'gerecht' (compliant): filed before the statutory cutoff.",
    },
    berlinExample: {
      de: "Wir haben alle Steuererklärungen fristgerecht eingereicht.",
      translation: {
        fr: "Nous avons transmis toutes les déclarations de revenus dans les délais.",
        en: "We filed all tax returns within the statutory deadline.",
      },
    },
  },
];
