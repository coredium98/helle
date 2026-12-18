import type {
  ConnectorMagnet,
  FixedCasePrepositionGroup,
  FunctionalVerbCollocation,
  SpatialPrepositionPair,
} from "./schemas";

export const SPATIAL_PREPOSITIONS: SpatialPrepositionPair[] = [
  {
    id: "prep_auf",
    preposition: "auf",
    spatialLabel: {
      fr: "Sur (contact horizontal dessus)",
      en: "On top of (horizontal surface contact)",
    },
    wohinExample: {
      verb: { fr: "legen (poser à plat)", en: "legen (lay flat, transitive)" },
      de: "Ich lege den Schlüssel auf den Tisch.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Je pose la clé sur la table (mouvement -> den).",
        en: "I lay the key onto the table (crossing -> den).",
      },
    },
    woExample: {
      verb: { fr: "liegen (être posé à plat)", en: "liegen (lie flat, static)" },
      de: "Der Schlüssel liegt auf dem Tisch.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "La clé est sur la table (immobile -> dem).",
        en: "The key lies on the table (static -> dem).",
      },
    },
  },
  {
    id: "prep_an",
    preposition: "an",
    spatialLabel: { fr: "Contre / Au bord vertical", en: "Against vertical surface / at edge" },
    wohinExample: {
      verb: { fr: "hängen (accrocher, faible)", en: "hängen (hang up, weak)" },
      de: "Wir hängen den Plan an die Wand.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Nous accrochons le plan au mur (franchissement -> die).",
        en: "We hang the map onto the wall (-> die).",
      },
    },
    woExample: {
      verb: { fr: "hängen (être accroché, fort)", en: "hängen (be hanging, strong)" },
      de: "Der Plan hängt an der Wand.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "Le plan est accroché au mur (statique -> der).",
        en: "The map hangs on the wall (-> der).",
      },
    },
  },
  {
    id: "prep_in",
    preposition: "in",
    spatialLabel: { fr: "Dans (espace fermé)", en: "Inside (enclosed volume)" },
    wohinExample: {
      verb: { fr: "gehen (entrer à pied)", en: "gehen (walk into)" },
      de: "Ich gehe kurz in den Späti.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "J'entre vite au Späti (entrée -> den).",
        en: "I step into the Späti (entering -> den).",
      },
    },
    woExample: {
      verb: { fr: "stehen (être à l'intérieur)", en: "stehen (stand inside)" },
      de: "Ich stehe schon im Späti.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "Je suis déjà dans le Späti (im = in dem).",
        en: "I am already inside the Späti (im = in dem).",
      },
    },
  },
  {
    id: "prep_unter",
    preposition: "unter",
    spatialLabel: { fr: "Sous", en: "Underneath" },
    wohinExample: {
      verb: { fr: "stellen (placer debout)", en: "stellen (place upright)" },
      de: "Er stellt die Tasche unter den Stuhl.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Il place le sac sous la chaise (-> den).",
        en: "He puts the bag under the chair (-> den).",
      },
    },
    woExample: {
      verb: { fr: "stehen (être posé debout)", en: "stehen (stand upright)" },
      de: "Die Tasche steht unter dem Stuhl.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "Le sac est sous la chaise (-> dem).",
        en: "The bag sits under the chair (-> dem).",
      },
    },
  },
  {
    id: "prep_ueber",
    preposition: "über",
    spatialLabel: { fr: "Au-dessus de (sans contact)", en: "Above / over (without contact)" },
    wohinExample: {
      verb: { fr: "hängen (suspendre)", en: "hängen (suspend above)" },
      de: "Sie hängt die Lampe über den Esstisch.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Elle suspend la lampe au-dessus de la table (-> den).",
        en: "She hangs the lamp above the dining table (-> den).",
      },
    },
    woExample: {
      verb: { fr: "hängen (être suspendu)", en: "hängen (hang static)" },
      de: "Die Lampe hängt über dem Esstisch.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "La lampe est suspendue au-dessus de la table (-> dem).",
        en: "The lamp hangs above the dining table (-> dem).",
      },
    },
  },
  {
    id: "prep_vor",
    preposition: "vor",
    spatialLabel: { fr: "Devant", en: "In front of" },
    wohinExample: {
      verb: { fr: "fahren (avancer vers)", en: "fahren (pull up to)" },
      de: "Das Taxi fährt direkt vor den Eingang.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Le taxi avance droit devant l'entrée (-> den).",
        en: "The taxi pulls right in front of the entrance (-> den).",
      },
    },
    woExample: {
      verb: { fr: "warten (attendre sur place)", en: "warten (wait stationary)" },
      de: "Das Taxi wartet schon vor dem Eingang.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "Le taxi attend déjà devant l'entrée (-> dem).",
        en: "The taxi is already waiting in front of the entrance (-> dem).",
      },
    },
  },
  {
    id: "prep_hinter",
    preposition: "hinter",
    spatialLabel: { fr: "Derrière", en: "Behind" },
    wohinExample: {
      verb: { fr: "stellen (ranger debout)", en: "stellen (park upright)" },
      de: "Ich stelle das Fahrrad hinter den Hofeingang.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Je range le vélo derrière l'entrée de la cour (-> den).",
        en: "I park the bike behind the courtyard gate (-> den).",
      },
    },
    woExample: {
      verb: { fr: "stehen (être rangé)", en: "stehen (stand parked)" },
      de: "Das Fahrrad steht sicher hinter dem Hofeingang.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "Le vélo est en sécurité derrière l'entrée de la cour (-> dem).",
        en: "The bike stands safely behind the courtyard gate (-> dem).",
      },
    },
  },
  {
    id: "prep_neben",
    preposition: "neben",
    spatialLabel: { fr: "À côté de", en: "Next to / beside" },
    wohinExample: {
      verb: { fr: "sich setzen (s'asseoir)", en: "sich setzen (sit down)" },
      de: "Ich setze mich neben den Kollegen.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Je m'assois à côté du collègue (mouvement -> den).",
        en: "I sit down next to my colleague (movement -> den).",
      },
    },
    woExample: {
      verb: { fr: "sitzen (être assis)", en: "sitzen (be seated)" },
      de: "Ich sitze neben dem Kollegen.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "Je suis assis à côté du collègue (statique -> dem).",
        en: "I am sitting next to my colleague (static -> dem).",
      },
    },
  },
  {
    id: "prep_zwischen",
    preposition: "zwischen",
    spatialLabel: { fr: "Entre deux repères", en: "Between two landmarks" },
    wohinExample: {
      verb: { fr: "legen (poser à plat)", en: "legen (place flat)" },
      de: "Leg den Vertrag bitte zwischen den Brief und den Pass.",
      casePin: "AKK (-n / das / die)",
      translation: {
        fr: "Pose le contrat entre la lettre et le passeport (-> den).",
        en: "Place the contract between the letter and the passport (-> den).",
      },
    },
    woExample: {
      verb: { fr: "liegen (se trouver à plat)", en: "liegen (lie flat)" },
      de: "Der Vertrag liegt zwischen dem Brief und dem Pass.",
      casePin: "DAT (-m / -r)",
      translation: {
        fr: "Le contrat se trouve entre la lettre et le passeport (-> dem).",
        en: "The contract lies between the letter and the passport (-> dem).",
      },
    },
  },
];

export const FIXED_CASE_PREPOSITIONS: FixedCasePrepositionGroup[] = [
  {
    id: "prep_grp_akk",
    governedCase: "AKKUSATIV",
    cefr: "A1",
    title: {
      fr: "Toujours Accusatif (-n : cible ou trajectoire)",
      en: "Always Accusative (-n: target or trajectory)",
    },
    prepositions: ["durch", "für", "gegen", "ohne", "um"],
    exampleDe: "Ohne den neuen Mietvertrag gibt es keine Anmeldung.",
    translation: {
      fr: "Sans le nouveau bail (den), il n'y a pas d'inscription domiciliaire.",
      en: "Without the new lease (den), there is no address registration.",
    },
  },
  {
    id: "prep_grp_dat",
    governedCase: "DATIV",
    cefr: "A1",
    title: {
      fr: "Toujours Datif (-m / -r : origine, moyen ou accompagnement)",
      en: "Always Dative (-m / -r: origin, accompaniment, or means)",
    },
    prepositions: ["aus", "bei", "mit", "nach", "seit", "von", "zu", "gegenüber"],
    exampleDe: "Ich fahre seit einem Monat täglich mit der S-Bahn zum Büro.",
    translation: {
      fr: "Depuis un mois (einem), je vais tous les jours au bureau (zum) en S-Bahn (der).",
      en: "For a month (einem), I have been taking the S-Bahn (der) to the office (zum) daily.",
    },
  },
  {
    id: "prep_grp_gen",
    governedCase: "GENITIV",
    cefr: "C1",
    title: {
      fr: "Toujours Génitif administratif (des + -s / der : courriers et rapports)",
      en: "Always Administrative Genitive (des + -s / der: formal reports)",
    },
    prepositions: ["aufgrund", "während", "trotz", "statt", "innerhalb", "hinsichtlich"],
    exampleDe: "Aufgrund des neuen Gesetzes prüfen wir die Belege innerhalb einer Woche.",
    translation: {
      fr: "En raison de la nouvelle loi (des Gesetzes), nous vérifions les pièces sous une semaine.",
      en: "Due to the new law (des Gesetzes), we audit the vouchers within one week.",
    },
  },
];

export const CONNECTOR_MAGNETS: ConnectorMagnet[] = [
  {
    id: "conn_pos0_pass",
    groupName: {
      fr: "Position 0 (neutres : rien ne bouge)",
      en: "Position 0 (pass-through: V2 stays put)",
    },
    positionRule: "POS_0_PASS",
    cefr: "A1",
    connectors: ["und", "aber", "oder", "denn", "sondern"],
    visualFormula: {
      fr: "[0: denn] + [1: Sujet] + [2: VERBE] + ...",
      en: "[0: denn] + [1: Subject] + [2: VERB] + ...",
    },
    exampleDe: "Ich ziehe nach Berlin, denn ich fange dort ein neues Mandat an.",
    translation: {
      fr: "Je déménage à Berlin, car j'y commence un nouveau mandat.",
      en: "I am moving to Berlin, because I am starting a new role there.",
    },
    cornelsenTopicId: "corn_a1b1_nebensaetze",
  },
  {
    id: "conn_end_magnet",
    groupName: {
      fr: "Aimant final (subordonnants : aspirent le verbe tout au bout)",
      en: "End Magnet (subordinators: pull verb to final slot)",
    },
    positionRule: "END_VERB_MAGNET",
    cefr: "B1",
    connectors: ["weil", "dass", "obwohl", "wenn", "während", "bevor", "falls", "sobald"],
    visualFormula: {
      fr: "..., [weil] + [Sujet] + ... + [PRÉFIXE·VERBE]",
      en: "..., [weil] + [Subject] + ... + [PREFIX·VERB]",
    },
    exampleDe: "Ich bleibe zu Hause, weil die S-Bahn heute nicht fährt.",
    translation: {
      fr: "Je reste à la maison parce que le S-Bahn ne roule pas aujourd'hui.",
      en: "I am staying home because the S-Bahn is not running today.",
    },
    cornelsenTopicId: "corn_a1b1_nebensaetze",
  },
  {
    id: "conn_pos1_inverter",
    groupName: {
      fr: "Position 1 (adverbes : collent immédiatement le verbe en Position 2)",
      en: "Position 1 Inverter (adverbs: pull verb directly ahead of subject)",
    },
    positionRule: "POS_1_INVERTER",
    cefr: "B2",
    connectors: ["deshalb", "trotzdem", "jedoch", "außerdem", "allerdings", "folglich"],
    visualFormula: {
      fr: "[1: trotzdem] + [2: VERBE] + [3: Sujet] + ...",
      en: "[1: trotzdem] + [2: VERB] + [3: Subject] + ...",
    },
    exampleDe: "Es regnet stark, trotzdem fahre ich mit dem Fahrrad ins Büro.",
    translation: {
      fr: "Il pleut fort ; malgré cela, je vais au bureau à vélo.",
      en: "It is raining hard; nevertheless, I bike to the office.",
    },
    cornelsenTopicId: "corn_b2c1_konnektoren_c1",
  },
];

export const FUNCTIONAL_COLLOCATIONS: FunctionalVerbCollocation[] = [
  {
    id: "fvg_bescheid_geben",
    cefr: "B1",
    chunk: "Bescheid geben",
    syllables: "Be·scheid ge·ben",
    plainVerbEquivalent: "informieren",
    valency: "jdm. (Dat)",
    meaning: {
      fr: "tenir au courant, faire signe (ultra-fréquent à Berlin)",
      en: "let someone know / notify",
    },
    exampleDe: "Gib mir bitte kurz Bescheid, wann du am Ostkreuz ankommst.",
    translation: {
      fr: "Fais-moi vite signe quand tu arrives à Ostkreuz.",
      en: "Please let me know briefly when you arrive at Ostkreuz.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_eine_entscheidung_treffen",
    cefr: "B1",
    chunk: "eine Entscheidung treffen",
    syllables: "ei·ne Ent·schei·dung tref·fen",
    plainVerbEquivalent: "entscheiden",
    valency: "über + Akk",
    meaning: {
      fr: "prendre une décision (tref·fen en allemand, jamais nehmen !)",
      en: "make a decision (always treffen, never nehmen!)",
    },
    exampleDe: "Der Vorstand trifft morgen eine endgültige Entscheidung.",
    translation: {
      fr: "Le comité exécutif prend demain une décision définitive.",
      en: "The executive board will make a final decision tomorrow.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_einen_antrag_stellen",
    cefr: "B1",
    chunk: "einen Antrag stellen",
    syllables: "ei·nen An·trag stel·len",
    plainVerbEquivalent: "beantragen",
    valency: "auf + Akk / bei + Dat",
    meaning: {
      fr: "déposer une demande officielle",
      en: "submit an official application",
    },
    exampleDe: "Sie können den Antrag direkt beim Berliner Bürgeramt stellen.",
    translation: {
      fr: "Vous pouvez déposer la demande directement auprès du Bürgeramt.",
      en: "You can submit the application directly at the Berlin citizens' office.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_zur_verfuegung_stehen",
    cefr: "B2",
    chunk: "zur Verfügung stehen",
    syllables: "zur Ver·fü·gung ste·hen",
    plainVerbEquivalent: "verfügbar sein",
    valency: "jdm. (Dat) + für (Akk)",
    meaning: {
      fr: "être à disposition (courriels professionnels)",
      en: "be available / at someone's disposal",
    },
    exampleDe: "Für Rückfragen stehe ich Ihnen jederzeit gern zur Verfügung.",
    translation: {
      fr: "Je reste volontiers à votre disposition pour toute question.",
      en: "I am happy to remain available at any time for follow-up questions.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_zur_verfuegung_stellen",
    cefr: "B2",
    chunk: "zur Verfügung stellen",
    syllables: "zur Ver·fü·gung stel·len",
    plainVerbEquivalent: "bereitstellen",
    valency: "jdm. (Dat) + etw. (Akk)",
    meaning: {
      fr: "mettre à disposition, fournir (actif : stellen vs statique : stehen)",
      en: "make available / provide (active stellen vs static stehen)",
    },
    exampleDe: "Der Mandant stellt uns alle Belege digital zur Verfügung.",
    translation: {
      fr: "Le client met toutes les pièces justificatives à notre disposition en format numérique.",
      en: "The client provides all vouchers to us digitally.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_in_anspruch_nehmen",
    cefr: "B2",
    chunk: "in Anspruch nehmen",
    syllables: "in An·spruch neh·men",
    plainVerbEquivalent: "nutzen / dauern",
    valency: "+ Akk",
    meaning: {
      fr: "recourir à (un service), mobiliser (du temps)",
      en: "avail oneself of / take up (time, service)",
    },
    exampleDe: "Die Prüfung des Berichts nimmt zwei Tage in Anspruch.",
    translation: {
      fr: "La vérification du rapport mobilise deux jours.",
      en: "Auditing the report takes up two days.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_in_kauf_nehmen",
    cefr: "B2",
    chunk: "in Kauf nehmen",
    syllables: "in Kauf neh·men",
    plainVerbEquivalent: "akzeptieren",
    valency: "+ Akk",
    meaning: {
      fr: "accepter un inconvénient en connaissance de cause",
      en: "accept a drawback as part of the deal",
    },
    exampleDe: "Für den Altbau in Kreuzberg nehme ich die vierte Etage ohne Aufzug in Kauf.",
    translation: {
      fr: "Pour le charme de l'ancien à Kreuzberg, j'accepte le 4e étage sans ascenseur.",
      en: "For the pre-war apartment in Kreuzberg, I accept the fourth floor without an elevator.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_zum_ausdruck_bringen",
    cefr: "B2",
    chunk: "zum Ausdruck bringen",
    syllables: "zum Aus·druck brin·gen",
    plainVerbEquivalent: "ausdrücken",
    valency: "+ Akk",
    meaning: {
      fr: "exprimer formellement",
      en: "express / convey formally",
    },
    exampleDe: "Die Leitung brachte ihre Zustimmung klar zum Ausdruck.",
    translation: {
      fr: "La direction a exprimé clairement son approbation.",
      en: "Management clearly expressed its approval.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_infrage_kommen",
    cefr: "C1",
    chunk: "infrage kommen",
    syllables: "in·fra·ge kom·men",
    plainVerbEquivalent: "möglich sein",
    valency: "für + Akk",
    meaning: {
      fr: "entrer en ligne de compte, être envisageable",
      en: "be considered / be a viable option",
    },
    exampleDe: "Diese Wohnung in Charlottenburg kommt für mich definitiv infrage.",
    translation: {
      fr: "Cet appartement à Charlottenburg entre clairement en ligne de compte pour moi.",
      en: "This apartment in Charlottenburg is definitely a viable contender for me.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_infrage_stellen",
    cefr: "C1",
    chunk: "infrage stellen",
    syllables: "in·fra·ge stel·len",
    plainVerbEquivalent: "anzweifeln",
    valency: "+ Akk",
    meaning: {
      fr: "remettre en question, contester",
      en: "call into question / challenge",
    },
    exampleDe: "Niemand stellt die Zuverlässigkeit dieser Zahlen infrage.",
    translation: {
      fr: "Personne ne remet en question la fiabilité de ces chiffres.",
      en: "Nobody calls the reliability of these figures into question.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_in_betracht_ziehen",
    cefr: "C1",
    chunk: "in Betracht ziehen",
    syllables: "in Be·tracht zie·hen",
    plainVerbEquivalent: "erwägen",
    valency: "+ Akk",
    meaning: {
      fr: "envisager, prendre en considération",
      en: "take into consideration / contemplate",
    },
    exampleDe: "Wir ziehen einen Umzug nach Berlin im Herbst ernsthaft in Betracht.",
    translation: {
      fr: "Nous envisageons sérieusement un déménagement à Berlin à l'automne.",
      en: "We are seriously considering a move to Berlin in the fall.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
  {
    id: "fvg_rechenschaft_ablegen",
    cefr: "C1",
    chunk: "Rechenschaft ablegen",
    syllables: "Re·chen·schaft ab·le·gen",
    plainVerbEquivalent: "verantworten",
    valency: "über + Akk / gegenüber + Dat",
    meaning: {
      fr: "rendre des comptes (gouvernance / audit)",
      en: "render account / report accountability",
    },
    exampleDe: "Der Vorstand legt jährlich gegenüber dem Ausschuss Rechenschaft ab.",
    translation: {
      fr: "Le conseil rend des comptes chaque année devant le comité.",
      en: "The board renders account annually to the committee.",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
  },
];
