import type { CefrLevel, LocalizedText } from "./schemas";

export interface VanPattenItem {
  id: string;
  cefr: CefrLevel;
  germanSentence: string;
  highlightedCue: string;
  question: LocalizedText;
  correctOptionIndex: 0 | 1;
  options: [LocalizedText, LocalizedText];
  explanation: LocalizedText;
  cornelsenTopicId: string;
}

export const VANPATTEN_ITEMS: VanPattenItem[] = [
  {
    id: "vp_case_ovs_hund_01",
    cefr: "A2",
    germanSentence: "Den Hund begrüßt der Nachbar im Hof.",
    highlightedCue: "Den ... der",
    question: {
      fr: "Qui fait l'action de saluer dans la cour ?",
      en: "Who is performing the greeting in the courtyard?",
    },
    correctOptionIndex: 1,
    options: [
      { fr: "Le chien salue le voisin", en: "The dog greets the neighbor" },
      { fr: "Le voisin salue le chien", en: "The neighbor greets the dog" },
    ],
    explanation: {
      fr: "Piège du 1er nom : 'Den Hund' est à l'accusatif (-n = cible), tandis que 'der Nachbar' est au nominatif (-r = sujet qui agit).",
      en: "First-Noun trap: 'Den Hund' carries Accusative -n (object), while 'der Nachbar' carries Nominative -r (agent).",
    },
    cornelsenTopicId: "corn_a1b1_wechselpraep",
  },
  {
    id: "vp_case_ovs_bericht_01",
    cefr: "B2",
    germanSentence: "Den Prüfungsbericht widerlegt der Mandant nicht.",
    highlightedCue: "Den ... der",
    question: {
      fr: "Qu'est-ce qui n'est pas réfuté ?",
      en: "Who fails to refute whom/what?",
    },
    correctOptionIndex: 0,
    options: [
      {
        fr: "Le client ne réfute pas le rapport d'audit",
        en: "The client does not refute the audit report",
      },
      {
        fr: "Le rapport d'audit ne réfute pas le client",
        en: "The audit report does not refute the client",
      },
    ],
    explanation: {
      fr: "L'allemand met 'Den Prüfungsbericht' en tête pour l'emphase, mais le marqueur 'Den' (-n) prouve que c'est l'objet direct.",
      en: "German fronts 'Den Prüfungsbericht' for topic emphasis, but 'Den' (-n) marks it as the direct object.",
    },
    cornelsenTopicId: "corn_b2c1_konnektoren_c1",
  },
  {
    id: "vp_klammer_fenster_auf_zu_01",
    cefr: "A1",
    germanSentence: "Ich mache das Fenster wegen des Lärms auf der Straße sofort zu.",
    highlightedCue: "mache ... zu",
    question: {
      fr: "Dans quel état se retrouve la fenêtre à la fin de la phrase ?",
      en: "What happens to the window by the end of the sentence?",
    },
    correctOptionIndex: 1,
    options: [
      { fr: "Ouverte (aufmachen)", en: "Opened (aufmachen)" },
      { fr: "Fermée (zumachen)", en: "Closed shut (zumachen)" },
    ],
    explanation: {
      fr: "Ne conclus jamais sur 'auf der Straße' au milieu : seule la toute dernière syllabe 'zu' ferme la tenaille de 'mache'.",
      en: "Never stop at 'auf der Straße' mid-sentence: only the final particle 'zu' closes the verb bracket 'mache ... zu'.",
    },
    cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
  },
  {
    id: "vp_stress_umfahren_01",
    cefr: "B2",
    germanSentence: "Zum Glück haben wir die Sperrung am Alexanderplatz rechtzeitig umfahren.",
    highlightedCue: "haben ... umfahren (sans -ge-)",
    question: {
      fr: "Que s'est-il passé au barrage d'Alexanderplatz ?",
      en: "What happened at the Alexanderplatz roadblock?",
    },
    correctOptionIndex: 0,
    options: [
      {
        fr: "Nous avons contourné le barrage sans le toucher",
        en: "We drove around the roadblock safely",
      },
      {
        fr: "Nous avons percuté et renversé le barrage",
        en: "We crashed into and knocked down the roadblock",
      },
    ],
    explanation: {
      fr: "L'absence de '-ge-' dans 'umfahren' (au lieu de 'umgefahren') prouve que c'est le verbe inséparable um·FÁH·ren (contourner).",
      en: "The absence of '-ge-' in 'umfahren' (versus 'umgefahren') proves it is inseparable um·FÁH·ren (bypass).",
    },
    cornelsenTopicId: "corn_b2c1_wechselpraefixe",
  },
  {
    id: "vp_wo_wohin_tisch_01",
    cefr: "A2",
    germanSentence: "Die Akte liegt schon seit gestern auf dem Schreibtisch.",
    highlightedCue: "auf dem (-m)",
    question: {
      fr: "S'agit-il d'un déplacement vers le bureau ou d'une position fixe ?",
      en: "Is the file moving onto the desk or resting in place?",
    },
    correctOptionIndex: 1,
    options: [
      { fr: "Déplacement vers le bureau (Wohin)", en: "Moving onto the desk (Wohin)" },
      { fr: "Position immobile sur le bureau (Wo)", en: "Resting stationary on the desk (Wo)" },
    ],
    explanation: {
      fr: "Le marqueur datif '-m' ('auf dem') couplé à 'liegt' code une position statique sans franchissement de frontière.",
      en: "The Dative pin '-m' ('auf dem') paired with 'liegt' encodes static location without boundary crossing.",
    },
    cornelsenTopicId: "corn_a1b1_wechselpraep",
  },
];
