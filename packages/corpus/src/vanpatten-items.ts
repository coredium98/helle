import type { VanPattenItem } from "./schemas";

export const VANPATTEN_ITEMS: VanPattenItem[] = [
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
    id: "vp_klammer_licht_an_aus_01",
    cefr: "A1",
    germanSentence: "Sie schaltet den Bildschirm im Besprechungsraum an der Tür aus.",
    highlightedCue: "schaltet ... aus",
    question: {
      fr: "L'écran est-il allumé ou éteint à la fin de l'action ?",
      en: "Is the screen switched on or switched off?",
    },
    correctOptionIndex: 0,
    options: [
      { fr: "Éteint (ausschalten)", en: "Switched off (ausschalten)" },
      { fr: "Allumé (einschalten)", en: "Switched on (einschalten)" },
    ],
    explanation: {
      fr: "'an der Tür' indique seulement l'emplacement ; le vrai préfixe verbal est 'aus' tout à la fin (schaltet ... aus).",
      en: "'an der Tür' only marks location; the verbal particle is 'aus' at the very end (schaltet ... aus).",
    },
    cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
  },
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
      fr: "Piège du 1er nom : 'Den Hund' porte l'accusatif (-n = cible), tandis que 'der Nachbar' est au nominatif (-r = sujet qui agit).",
      en: "First-Noun trap: 'Den Hund' carries Accusative -n (object), while 'der Nachbar' carries Nominative -r (agent).",
    },
    cornelsenTopicId: "corn_a1b1_wechselpraep",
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
  {
    id: "vp_wo_wohin_wand_01",
    cefr: "A2",
    germanSentence: "Wir hängen den Linienplan der U-Bahn direkt neben den Spiegel.",
    highlightedCue: "neben den (-n)",
    question: {
      fr: "Le plan est-il déjà immobile au mur ou en train d'y être placé ?",
      en: "Is the transit map already hanging still or being placed there?",
    },
    correctOptionIndex: 0,
    options: [
      {
        fr: "En cours de placement (franchissement Wohin -> den)",
        en: "Being placed onto the spot (Wohin -> den)",
      },
      { fr: "Déjà fixé sans mouvement (Wo -> dem)", en: "Already hanging stationary (Wo -> dem)" },
    ],
    explanation: {
      fr: "Le marqueur accusatif '-n' ('neben den Spiegel') indique le franchissement vers une cible (Wohin).",
      en: "The Accusative marker '-n' ('neben den Spiegel') signals movement into target position (Wohin).",
    },
    cornelsenTopicId: "corn_a1b1_wechselpraep",
  },
  {
    id: "vp_dative_recipient_01",
    cefr: "B1",
    germanSentence: "Dem neuen Mieter übergibt der Hausmeister morgens die Schlüssel.",
    highlightedCue: "Dem ... der",
    question: {
      fr: "Qui remet les clés à qui ?",
      en: "Who is handing the keys to whom?",
    },
    correctOptionIndex: 1,
    options: [
      {
        fr: "Le nouveau locataire remet les clés au concierge",
        en: "The new tenant hands the keys to the caretaker",
      },
      {
        fr: "Le concierge remet les clés au nouveau locataire",
        en: "The caretaker hands the keys to the new tenant",
      },
    ],
    explanation: {
      fr: "'Dem neuen Mieter' est au datif (-m = bénéficiaire placé en tête), tandis que 'der Hausmeister' est le sujet au nominatif.",
      en: "'Dem neuen Mieter' carries Dative -m (fronted recipient), whereas 'der Hausmeister' is the Nominative agent.",
    },
    cornelsenTopicId: "corn_a1b1_nebensaetze",
  },
  {
    id: "vp_connector_weil_deshalb_01",
    cefr: "B1",
    germanSentence: "Die Ringbahn fällt heute aus, deshalb nehme ich das Fahrrad.",
    highlightedCue: "deshalb nehme ich",
    question: {
      fr: "Quelle est la cause et quelle est la conséquence ?",
      en: "Which clause states the cause and which states the consequence?",
    },
    correctOptionIndex: 0,
    options: [
      {
        fr: "Panne du Ringbahn = cause ; prendre le vélo = conséquence",
        en: "Ringbahn outage = cause; biking = consequence",
      },
      {
        fr: "Prendre le vélo = cause ; panne du Ringbahn = conséquence",
        en: "Biking = cause; Ringbahn outage = consequence",
      },
    ],
    explanation: {
      fr: "'deshalb' introduit la conséquence en Position 1 et attire immédiatement le verbe conjugué ('nehme') en Position 2.",
      en: "'deshalb' introduces the consequence in Position 1 and immediately pulls the conjugated verb ('nehme') into Position 2.",
    },
    cornelsenTopicId: "corn_a1b1_nebensaetze",
  },
  {
    id: "vp_false_friend_bekommen_01",
    cefr: "A1",
    germanSentence: "Morgen bekomme ich endlich meine neue Steueridentifikationsnummer.",
    highlightedCue: "bekomme",
    question: {
      fr: "Que signifie exactement cette phrase ?",
      en: "What does this sentence actually mean?",
    },
    correctOptionIndex: 0,
    options: [
      {
        fr: "Je reçois enfin mon numéro fiscal demain",
        en: "I am finally receiving my tax ID tomorrow",
      },
      {
        fr: "Je deviens enfin résident fiscal demain",
        en: "I am finally becoming a taxpayer tomorrow",
      },
    ],
    explanation: {
      fr: "Mécanique des briques : 'be-' transitif + 'kommen' (ce qui vient jusqu'à toi) signifie toujours 'recevoir / obtenir', tandis que 'devenir' se dit 'werden'.",
      en: "Classic US English false friend: 'bekommen' always means 'to receive/get', never 'to become' ('werden').",
    },
    cornelsenTopicId: "corn_a1b1_perfekt",
  },
  {
    id: "vp_stress_umfahren_01",
    cefr: "B2",
    germanSentence: "Zum Glück haben wir die Sperrung am Alexanderplatz rechtzeitig umfahren.",
    highlightedCue: "haben ... umfahren",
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
      fr: "L'absence de '-ge-' dans 'umfahren' (au lieu de 'umgefahren') prouve que c'est le verbe inséparable à accent sur le radical (contourner).",
      en: "The absence of '-ge-' in 'umfahren' (versus 'umgefahren') proves it is inseparable stem-stressed 'umfahren' (bypass).",
    },
    cornelsenTopicId: "corn_b2c1_wechselpraefixe",
  },
  {
    id: "vp_stress_uebersetzen_01",
    cefr: "B2",
    germanSentence: "Die kleine Fähre hat uns in fünf Minuten ans andere Ufer übergesetzt.",
    highlightedCue: "übergesetzt",
    question: {
      fr: "Quelle action est décrite par 'übergesetzt' ?",
      en: "Which action does 'übergesetzt' express here?",
    },
    correctOptionIndex: 1,
    options: [
      {
        fr: "Une traduction linguistique vers une autre langue",
        en: "Translating a text into another language",
      },
      {
        fr: "Une traversée physique sur l'eau jusqu'à l'autre rive",
        en: "Ferrying physically across water to the other bank",
      },
    ],
    explanation: {
      fr: "La brique intercalée '-ge-' dans 'übergesetzt' signale la variante séparable (accent sur über-) : faire traverser un cours d'eau.",
      en: "The '-ge-' wedge inside 'übergesetzt' signals the separable prefix-stressed variant: physical crossing by ferry.",
    },
    cornelsenTopicId: "corn_b2c1_wechselpraefixe",
  },
  {
    id: "vp_case_ovs_bericht_01",
    cefr: "B2",
    germanSentence: "Den Prüfungsbericht widerlegt der Mandant nicht.",
    highlightedCue: "Den ... der",
    question: {
      fr: "Qui ne réfute pas quoi ?",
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
      fr: "L'allemand place 'Den Prüfungsbericht' en tête pour le mettre en relief, mais 'Den' (-n) prouve que c'est l'objet direct.",
      en: "German fronts 'Den Prüfungsbericht' for topic emphasis, but 'Den' (-n) marks it as the direct object.",
    },
    cornelsenTopicId: "corn_b2c1_konnektoren_c1",
  },
  {
    id: "vp_fvg_stehen_stellen_01",
    cefr: "C1",
    germanSentence: "Die Abteilung stellt dem Prüfer sämtliche Belege elektronisch zur Verfügung.",
    highlightedCue: "stellt ... zur Verfügung",
    question: {
      fr: "Quel est le rôle du service dans cette phrase ?",
      en: "What role does the department play in this sentence?",
    },
    correctOptionIndex: 0,
    options: [
      {
        fr: "Il fournit activement les pièces à l'auditeur",
        en: "It actively provides the vouchers to the auditor",
      },
      { fr: "Il attend simplement d'être consulté", en: "It merely waits to be consulted" },
    ],
    explanation: {
      fr: "'zur Verfügung stellen' (causatif) signifie fournir/mettre à disposition, tandis que 'zur Verfügung stehen' signifie être disponible.",
      en: "'zur Verfügung stellen' (causative) means actively providing, whereas 'zur Verfügung stehen' means being available.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
];
