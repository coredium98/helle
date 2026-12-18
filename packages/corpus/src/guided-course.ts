import type { CourseUnit } from "./schemas";

export const COURSE_UNITS: CourseUnit[] = [
  // =========================================================================
  // TRACK 1: FOUNDATION A1-A2 (UNITS 1 TO 8 - ZERO-TRANSLATION BERLIN SURVIVAL)
  // =========================================================================
  {
    id: "unit_01_sounds_greetings",
    unitNumber: 1,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 12,
    title: {
      fr: "Lire l'allemand, saluer et se présenter",
      en: "Reading German, Greetings & Introducing Yourself",
    },
    goal: {
      fr: "Associer directement les lettres allemandes à leur vrai son et réagir en allemand face à un voisin à Berlin (sans traduire).",
      en: "Link German spelling directly to authentic sound and respond straight in German to a Berlin neighbor.",
    },
    grammarModuleId: "mod_msl_sounds",
    unitCoachTip: {
      fr: "Écoute la question du voisin en allemand, regarde les étiquettes de situation [Kanada -> Berlin] et assemble directement ta réponse allemande sans formuler de phrase française dans ta tête.",
      en: "Listen to the neighbor's German question, scan the visual situation chips [Kanada -> Berlin], and assemble your German response directly without translating.",
    },
    essentialLexemeIds: [
      "fnd_surv_greetings",
      "fnd_pron_ich_du",
      "fnd_pron_sie_polite",
      "fnd_verb_sein",
      "fnd_verb_heissen_wohnen",
      "fnd_surv_slowly_repeat",
    ],
    dialogueId: "dlg_berlin_kiez_intro_01",
    recommendedRootId: "root_v_kommen",
    practiceExercises: [
      {
        id: "uex_01_a",
        germanContextPrompt: "Nachbar Jonas fragt: Hallo! Woher kommst du und wo wohnst du jetzt?",
        visualSceneCues: [
          "[Person : Ich]",
          "[Herkunft : aus Kanada]",
          "[Wohnort jetzt : in Berlin]",
        ],
        promptTranslation: {
          fr: "Je suis du Canada et j'habite maintenant à Berlin.",
          en: "I am from Canada and live in Berlin now.",
        },
        targetGerman: "Ich bin aus Kanada und wohne jetzt in Berlin.",
        scrambledBricks: ["Ich", "bin", "aus Kanada", "und", "wohne", "jetzt", "in Berlin."],
        coachingHint: {
          fr: "Ich + bin + origine, puis und + wohne + jetzt + lieu.",
          en: "Ich + bin + origin, then und + wohne + jetzt + place.",
        },
      },
      {
        id: "uex_01_b",
        germanContextPrompt: "Am Schalter im Amt: Du verstehst ein Wort nicht (formell: Sie).",
        visualSceneCues: [
          "[Höflich : Entschuldigung]",
          "[Frage Ja/Nein : sprechen Sie]",
          "[Sprache : Englisch?]",
        ],
        promptTranslation: {
          fr: "Excusez-moi, parlez-vous anglais ? (vouvoiement poli)",
          en: "Excuse me, do you speak English? (polite formal)",
        },
        targetGerman: "Entschuldigung, sprechen Sie Englisch?",
        scrambledBricks: ["Entschuldigung,", "sprechen", "Sie", "Englisch?"],
        coachingHint: {
          fr: "Question Oui/Non : le verbe « sprechen » ouvre la question devant « Sie ».",
          en: "Yes/No question: conjugated 'sprechen' sits directly ahead of 'Sie'.",
        },
      },
      {
        id: "uex_01_c",
        germanContextPrompt: "Jemand spricht sehr schnell auf der Straße.",
        visualSceneCues: ["[Ich]", "[Aktion : lerne]", "[Status : noch Deutsch]"],
        promptTranslation: {
          fr: "J'apprends encore l'allemand.",
          en: "I am still learning German.",
        },
        targetGerman: "Ich lerne noch Deutsch.",
        scrambledBricks: ["Ich", "lerne", "noch", "Deutsch."],
        coachingHint: {
          fr: "« noch » suit le verbe conjugué « lerne ».",
          en: "'noch' sits right after conjugated 'lerne'.",
        },
      },
    ],
  },
  {
    id: "unit_02_cafe_genders_negation",
    unitNumber: 2,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 14,
    title: {
      fr: "Commander au café, relais du genre et dire non (kein/nicht)",
      en: "Ordering at a Cafe, Gender Signal Relay & kein/nicht",
    },
    goal: {
      fr: "Commander directement en allemand au comptoir, voir le relais -s sur « ein stilles Wasser » et manier kein vs nicht.",
      en: "Order directly at a Berlin counter, spot the '-s' signal relay on 'ein stilles Wasser', and choose kein vs nicht.",
    },
    grammarModuleId: "mod_concept_monoflexion",
    unitCoachTip: {
      fr: "Visualise directement l'objet au comptoir : bouteille d'eau plate à emporter -> « Ein stilles Wasser zum Mitnehmen, bitte ».",
      en: "Picture the object at the counter directly: still water bottle to go -> 'Ein stilles Wasser zum Mitnehmen, bitte'.",
    },
    essentialLexemeIds: [
      "fnd_verb_haben",
      "fnd_surv_polite_bitte_danke",
      "fnd_surv_cafe_water_card",
      "fnd_neg_nicht_vs_kein",
      "fnd_pron_mein_dein",
      "lex_n_broetchen_01",
    ],
    dialogueId: "dlg_berlin_baeckerei_01",
    recommendedRootId: "root_v_nehmen",
    practiceExercises: [
      {
        id: "uex_02_a",
        germanContextPrompt: "Barista im Café fragt: Hallo! Was bekommen Sie?",
        visualSceneCues: [
          "[1x das Wasser (ohne Sprudel -> stilles)]",
          "[unterwegs -> zum Mitnehmen]",
          "[bitte]",
        ],
        promptTranslation: {
          fr: "Une eau plate pour emporter, s'il vous plaît.",
          en: "One still water to go, please.",
        },
        targetGerman: "Ein stilles Wasser zum Mitnehmen, bitte.",
        scrambledBricks: ["Ein", "stilles Wasser", "zum Mitnehmen,", "bitte."],
        coachingHint: {
          fr: "das Wasser -> « Ein » est muet, donc « stilles » porte le -s du neutre !",
          en: "das Wasser -> 'Ein' lacks -s, so 'stilles' relays the neuter '-s'!",
        },
      },
      {
        id: "uex_02_b",
        germanContextPrompt: "Bäcker sagt: Nur Barzahlung heute!",
        visualSceneCues: ["[Ich habe]", "[leider]", "[0 EUR Münzen/Scheine -> kein Bargeld]"],
        promptTranslation: {
          fr: "Je n'ai malheureusement pas d'argent comptant.",
          en: "Unfortunately I have no cash.",
        },
        targetGerman: "Ich habe leider kein Bargeld.",
        scrambledBricks: ["Ich", "habe", "leider", "kein", "Bargeld."],
        coachingHint: {
          fr: "Négation d'un nom indéfini (Bargeld) -> « kein » !",
          en: "Negating the noun 'Bargeld' -> 'kein'!",
        },
      },
      {
        id: "uex_02_c",
        germanContextPrompt: "Nachbar fragt: Wo kaufst du morgens Brötchen?",
        visualSceneCues: [
          "[Fokus Ort : Hier]",
          "[Existenz : gibt es]",
          "[der Bäcker -> Akkusativ : einen guten Bäcker]",
        ],
        promptTranslation: {
          fr: "Ici, il y a une bonne boulangerie.",
          en: "Right here, there is a good bakery.",
        },
        targetGerman: "Hier gibt es einen guten Bäcker.",
        scrambledBricks: ["Hier", "gibt es", "einen guten", "Bäcker."],
        coachingHint: {
          fr: "Hier en Col. 1 -> verbe « gibt » en Col. 2 + Accusatif masculin « einen guten Bäcker ».",
          en: "Hier in Col. 1 -> verb 'gibt' in Col. 2 + masculine Accusative 'einen guten Bäcker'.",
        },
      },
    ],
  },
  {
    id: "unit_03_questions_numbers_time",
    unitNumber: 3,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 14,
    title: {
      fr: "Questions (W-Fragen), chiffres, prix et l'horloge « halb drei »",
      en: "Questions (W-Words), Numbers, Prices & 'halb drei' Clock",
    },
    goal: {
      fr: "Lire l'horloge allemande directement (14:30 = halb drei) et poser des questions sur le prix ou l'horaire.",
      en: "Read the German clock directly (14:30 = halb drei) and ask prices or departure times.",
    },
    grammarModuleId: "mod_concept_felder",
    unitCoachTip: {
      fr: "Regarde le cadran « 14:30 » et pense directement « halb drei » (la moitié du chemin vers 3) sans jamais convertir par le français.",
      en: "See '14:30' on the clock and think 'halb drei' (halfway toward 3) directly without converting through English.",
    },
    essentialLexemeIds: [
      "fnd_q_wer_was",
      "fnd_q_wie_wieviel",
      "fnd_q_wann_warum",
      "fnd_time_numbers_core",
      "fnd_time_halb_drei",
      "fnd_neg_ja_nein_doch",
    ],
    dialogueId: "dlg_berlin_markt_preise_01",
    recommendedRootId: "root_v_kaufen",
    practiceExercises: [
      {
        id: "uex_03_a",
        germanContextPrompt: "Am Fahrkartenautomaten: Du siehst keinen Preis für das Ticket.",
        visualSceneCues: ["[Entschuldigung]", "[Frage Preis : wie viel + kostet]", "[das Ticket?]"],
        promptTranslation: {
          fr: "Excusez-moi, combien coûte le billet ?",
          en: "Excuse me, how much does the ticket cost?",
        },
        targetGerman: "Entschuldigung, wie viel kostet das Ticket?",
        scrambledBricks: ["Entschuldigung,", "wie viel", "kostet", "das Ticket?"],
        coachingHint: {
          fr: "wie viel (Col. 1) + kostet (Col. 2) + das Ticket.",
          en: "wie viel (Col. 1) + kostet (Col. 2) + das Ticket.",
        },
      },
      {
        id: "uex_03_b",
        germanContextPrompt: "Freundin fragt: Wann treffen wir uns heute? [Uhr zeigt: 14:30]",
        visualSceneCues: ["[Wir + treffen uns]", "[Zeit : heute]", "[14:30 -> um halb drei]"],
        promptTranslation: {
          fr: "On se rejoint aujourd'hui à quatorze heures trente (2 h 30).",
          en: "We are meeting today at two-thirty.",
        },
        targetGerman: "Wir treffen uns heute um halb drei.",
        scrambledBricks: ["Wir", "treffen uns", "heute", "um halb drei."],
        coachingHint: {
          fr: "14:30 = mi-chemin vers 3 -> « um halb drei ».",
          en: "14:30 = halfway toward 3 -> 'um halb drei'.",
        },
      },
      {
        id: "uex_03_c",
        germanContextPrompt: "Am Bahnsteig: Du suchst die Abfahrtszeit für den nächsten Zug.",
        visualSceneCues: [
          "[Frage Zeit : Wann]",
          "[Pos. 2 : fährt]",
          "[der nächste Zug]",
          "[Satzende : ab?]",
        ],
        promptTranslation: {
          fr: "Quand part le prochain train ?",
          en: "When does the next train depart?",
        },
        targetGerman: "Wann fährt der nächste Zug ab?",
        scrambledBricks: ["Wann", "fährt", "der nächste Zug", "ab?"],
        coachingHint: {
          fr: "Wann (Col. 1) + fährt (Col. 2) ... + ab (Col. 4).",
          en: "Wann (Col. 1) + fährt (Col. 2) ... + ab (Col. 4).",
        },
      },
    ],
  },
  {
    id: "unit_04_modals_groceries",
    unitNumber: 4,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 15,
    title: {
      fr: "La Tenaille des 6 Modaux (möchten, können, müssen) au quotidien",
      en: "The 6-Modal Bracket (möchten, können, müssen) in Daily Life",
    },
    goal: {
      fr: "Activer automatiquement la tenaille [Modal Pos. 2 ... Infinitif Fin] pour commander, demander de l'aide ou une permission.",
      en: "Fire the [Modal Pos. 2 ... Raw Infinitive End] bracket automatically for requests, ability, and permission.",
    },
    grammarModuleId: "mod_concept_felder",
    unitCoachTip: {
      fr: "Pense en 2 piliers : pose ton intention en Col. 2 (ich möchte / können Sie / darf ich), mets les détails au milieu, et ferme avec l'action brute en -en.",
      en: "Think in 2 posts: plant your modal intent in Col. 2, drop details in the middle, and close with the raw -en action.",
    },
    essentialLexemeIds: [
      "fnd_mod_moechten",
      "fnd_mod_koennen",
      "fnd_mod_muessen",
      "fnd_mod_wollen",
      "fnd_mod_duerfen",
      "fnd_mod_sollen",
      "fnd_surv_food_meals",
    ],
    dialogueId: "dlg_berlin_supermarkt_01",
    recommendedRootId: "root_v_brauchen",
    practiceExercises: [
      {
        id: "uex_04_a",
        germanContextPrompt: "Im Café am Morgen: Was möchten Sie?",
        visualSceneCues: [
          "[Wunsch : Ich möchte]",
          "[Objekt : einen Kaffee zum Mitnehmen]",
          "[Klammer Ende : bestellen]",
        ],
        promptTranslation: {
          fr: "Je voudrais commander un café pour emporter.",
          en: "I would like to order a coffee to go.",
        },
        targetGerman: "Ich möchte einen Kaffee zum Mitnehmen bestellen.",
        scrambledBricks: ["Ich", "möchte", "einen Kaffee", "zum Mitnehmen", "bestellen."],
        coachingHint: {
          fr: "möchte (Col. 2) ... bestellen (Col. 4).",
          en: "möchte (Col. 2) ... bestellen (Col. 4).",
        },
      },
      {
        id: "uex_04_b",
        germanContextPrompt: "Am Telefon: Die Person spricht viel zu schnell.",
        visualSceneCues: [
          "[Bitte Ja/Nein : Können Sie]",
          "[das · bitte langsamer]",
          "[Klammer Ende : sagen?]",
        ],
        promptTranslation: {
          fr: "Pouvez-vous dire ça plus lentement, s'il vous plaît ?",
          en: "Can you say that more slowly, please?",
        },
        targetGerman: "Können Sie das bitte langsamer sagen?",
        scrambledBricks: ["Können", "Sie", "das", "bitte langsamer", "sagen?"],
        coachingHint: {
          fr: "Können ouvre la question, sagen ferme la Colonne 4.",
          en: "Können opens the question, raw sagen closes Column 4.",
        },
      },
      {
        id: "uex_04_c",
        germanContextPrompt: "An der Kasse im Späti: Du hast nur deine Bankkarte.",
        visualSceneCues: [
          "[Erlaubnis : Darf ich]",
          "[Ort + Mittel : hier mit Karte]",
          "[Klammer Ende : zahlen?]",
        ],
        promptTranslation: {
          fr: "Est-ce que j'ai le droit de payer par carte ici ?",
          en: "May I pay by card here?",
        },
        targetGerman: "Darf ich hier mit Karte zahlen?",
        scrambledBricks: ["Darf", "ich", "hier", "mit Karte", "zahlen?"],
        coachingHint: {
          fr: "Darf (permission) en tête + zahlen à l'infinitif tout au bout.",
          en: "Darf up front + raw zahlen closing the end.",
        },
      },
    ],
  },
  {
    id: "unit_05_ubahn_separable_prefixes",
    unitNumber: 5,
    track: "FOUNDATION_A1_A2",
    cefr: "A1",
    estimatedMinutes: 15,
    title: {
      fr: "Propulsion (gehen/fahren) et vecteurs spatiaux en U-Bahn",
      en: "Propulsion (gehen/fahren) & Spatial Vectors on the U-Bahn",
    },
    goal: {
      fr: "Penser les trajets berlinois directement en [Mouvement physique + Flèche spatiale à la fin] (ein, um, aus, ab, an).",
      en: "Think Berlin transit directly as [Physical Motion + Spatial Vector at End] (ein, um, aus, ab, an).",
    },
    grammarModuleId: "mod_concept_wortbildung",
    unitCoachTip: {
      fr: "Ne pense jamais « embarquer / correspondance / débarquer » : vois la marche [steigen] + la flèche [ein = dedans / um = changement / aus = dehors].",
      en: "Do not think 'board / transfer / exit': see the step [steigen] + the spatial arrow [ein = in / um = switch / aus = out].",
    },
    essentialLexemeIds: [
      "fnd_surv_transit_steigen",
      "fnd_time_directions",
      "fnd_q_wo_wohin_woher",
      "lex_v_ankommen_01",
      "lex_v_abfahren_01",
      "lex_v_mitfahren_01",
      "lex_n_bahnsteig_01",
    ],
    dialogueId: "dlg_berlin_ubahn_weg_01",
    recommendedRootId: "root_v_fahren",
    practiceExercises: [
      {
        id: "uex_05_a",
        germanContextPrompt: "Anzeigetafel am Hauptbahnhof: [ICE Berlin · 08:00 · Abfahrt]",
        visualSceneCues: [
          "[Der Zug]",
          "[Schienen-Bewegung : fährt]",
          "[08:00 : um acht Uhr]",
          "[Vektor Start/Weg : ab]",
        ],
        promptTranslation: {
          fr: "Le train part à huit heures.",
          en: "The train departs at eight o'clock.",
        },
        targetGerman: "Der Zug fährt um acht Uhr ab.",
        scrambledBricks: ["Der Zug", "fährt", "um acht Uhr", "ab."],
        coachingHint: {
          fr: "fährt en Col. 2 + vecteur détaché « ab » en Col. 4.",
          en: "fährt in Col. 2 + detached vector 'ab' in Col. 4.",
        },
      },
      {
        id: "uex_05_b",
        germanContextPrompt:
          "U-Bahn-Plan: [Start hier -> ein] + [Alexanderplatz -> Linie wechseln: um]",
        visualSceneCues: ["[Wir steigen ... hier ... ein]", "[und steigen ... am Alex ... um]"],
        promptTranslation: {
          fr: "On embarque ici et on change de ligne à Alexanderplatz.",
          en: "We board here and transfer at Alexanderplatz.",
        },
        targetGerman: "Wir steigen hier ein und steigen am Alex um.",
        scrambledBricks: ["Wir", "steigen", "hier", "ein", "und steigen", "am Alex", "um."],
        coachingHint: {
          fr: "Deux vecteurs sur steigen : steigen ... ein, puis steigen ... um.",
          en: "Two vectors on steigen: steigen ... ein, then steigen ... um.",
        },
      },
      {
        id: "uex_05_c",
        germanContextPrompt:
          "Tourist fragt auf der Straße: Wo ist die U-Bahn-Station? [Pfeil: ↑ dann ←]",
        visualSceneCues: ["[Zu Fuß höflich : Gehen Sie]", "[↑ hier geradeaus]", "[dann ← links]"],
        promptTranslation: {
          fr: "Allez tout droit ici, puis à gauche.",
          en: "Go straight ahead here and then left.",
        },
        targetGerman: "Gehen Sie hier geradeaus und dann links.",
        scrambledBricks: ["Gehen Sie", "hier", "geradeaus", "und dann", "links."],
        coachingHint: {
          fr: "À pied = Gehen Sie + trajectoire ↑ geradeaus -> ← links.",
          en: "On foot = Gehen Sie + ↑ geradeaus -> ← links.",
        },
      },
    ],
  },
  {
    id: "unit_06_space_neighborhood_cases",
    unitNumber: 6,
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    estimatedMinutes: 16,
    title: {
      fr: "Posture (stehen/liegen) et franchissement spatial (Wohin vs Wo)",
      en: "Object Posture (stehen/liegen) & Spatial Thresholds (Wohin vs Wo)",
    },
    goal: {
      fr: "Voir un objet dans l'espace comme un natif : à plat vs debout, et franchissement (auf den Tisch) vs ancrage (auf dem Tisch).",
      en: "See objects in space like a native: flat vs upright, and boundary crossing (auf den Tisch) vs static rest (auf dem Tisch).",
    },
    grammarModuleId: "mod_concept_kasus",
    unitCoachTip: {
      fr: "Regarde la scène : 1) La clé est plate -> legen/liegen ; 2) Est-ce que ta main la dépose (A->B = den) ou est-elle déjà posée sans bouger (dem) ?",
      en: "Scan two visuals: 1) Key lies flat -> legen/liegen; 2) Moving onto surface (A->B = den) or resting still (dem)?",
    },
    essentialLexemeIds: [
      "fnd_surv_home_warmmiete",
      "fnd_verb_es_gibt",
      "lex_n_schluessel_01",
      "lex_n_buero_01",
      "lex_v_anmachen_01",
      "lex_v_aufmachen_01",
    ],
    dialogueId: "dlg_berlin_fahrrad_01",
    recommendedRootId: "root_v_machen",
    practiceExercises: [
      {
        id: "uex_06_a",
        germanContextPrompt:
          "Szene: Deine Hand bewegt den flachen Schlüssel -> auf die Tischfläche (Wohin?).",
        visualSceneCues: [
          "[Ich + lege (flach bewegen)]",
          "[Objekt : den Schlüssel]",
          "[Ziel A->B : auf den Tisch]",
        ],
        promptTranslation: {
          fr: "Je pose la clé sur la table (mouvement vers la table).",
          en: "I put the key onto the table (movement onto surface).",
        },
        targetGerman: "Ich lege den Schlüssel auf den Tisch.",
        scrambledBricks: ["Ich", "lege", "den Schlüssel", "auf den Tisch."],
        coachingHint: {
          fr: "Mouvement à plat = lege + franchissement Wohin -> auf DEN Tisch.",
          en: "Flat placement = lege + Wohin crossing -> auf DEN Tisch.",
        },
      },
      {
        id: "uex_06_b",
        germanContextPrompt: "Szene: Der Schlüssel ruht schon still auf der Tischfläche (Wo?).",
        visualSceneCues: [
          "[Subjekt : Der Schlüssel]",
          "[flach ruhend : liegt]",
          "[Ort statisch : auf dem Tisch]",
        ],
        promptTranslation: {
          fr: "La clé est posée sur la table (immobile).",
          en: "The key is lying on the table (static).",
        },
        targetGerman: "Der Schlüssel liegt auf dem Tisch.",
        scrambledBricks: ["Der Schlüssel", "liegt", "auf dem Tisch."],
        coachingHint: {
          fr: "Immobile à plat = liegt + ancrage Wo -> auf DEM Tisch.",
          en: "Static flat = liegt + Wo anchor -> auf DEM Tisch.",
        },
      },
      {
        id: "uex_06_c",
        germanContextPrompt: "Fahrrad-Werkstatt: Die Lampe vorne bleibt dunkel.",
        visualSceneCues: [
          "[Das Licht]",
          "[geht]",
          "[Negation : nicht mehr]",
          "[Kontakt/Strom : an]",
        ],
        promptTranslation: {
          fr: "La lumière ne s'allume plus.",
          en: "The light no longer turns on.",
        },
        targetGerman: "Das Licht geht nicht mehr an.",
        scrambledBricks: ["Das Licht", "geht", "nicht mehr", "an."],
        coachingHint: {
          fr: "an·gehen (s'allumer) : geht en Col. 2, nicht mehr juste avant « an » en Col. 4.",
          en: "an·gehen (come on): geht in Col. 2, nicht mehr right before 'an' in Col. 4.",
        },
      },
    ],
  },
  {
    id: "unit_07_spoken_past_perfekt",
    unitNumber: 7,
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    estimatedMinutes: 16,
    title: {
      fr: "Raconter sa journée en allemand parlé (Perfekt & war/hatte)",
      en: "Telling Your Day in Spoken German (Perfekt & war/hatte)",
    },
    goal: {
      fr: "Parler du passé avec le réflexe natif berlinois : « bin » si déplacement A->B, « habe » sinon, et zéro ge- sur les soudés.",
      en: "Narrate past events with the Berlin reflex: 'bin' for A->B motion, 'habe' otherwise, and zero ge- on welded prefixes.",
    },
    grammarModuleId: "mod_concept_tempus_ton",
    unitCoachTip: {
      fr: "Demande-toi uniquement : est-ce que mon corps a changé de lieu (A->B = ich bin ... angekommen) ou fait une action sur place (ich habe ... eingekauft) ?",
      en: "Ask one physical question: did my body move A->B ('ich bin ... angekommen') or act on something ('ich habe ... eingekauft')?",
    },
    essentialLexemeIds: [
      "fnd_time_heute_morgen_gestern",
      "lex_v_umziehen_01",
      "lex_v_mitbringen_01",
      "lex_v_ausdrucken_01",
      "lex_v_bekommen_01",
      "lex_n_buergeramt_01",
    ],
    dialogueId: "dlg_berlin_buergeramt_01",
    recommendedRootId: "root_v_ziehen",
    practiceExercises: [
      {
        id: "uex_07_a",
        germanContextPrompt: "Kollege fragt: Seit wann bist du in Berlin? [Reise A->B war gestern]",
        visualSceneCues: [
          "[A->B Bewegung : Ich bin]",
          "[Zeit : gestern · Ort : in Berlin]",
          "[an + ge + kommen]",
        ],
        promptTranslation: {
          fr: "Je suis arrivé à Berlin hier.",
          en: "I arrived in Berlin yesterday.",
        },
        targetGerman: "Ich bin gestern in Berlin angekommen.",
        scrambledBricks: ["Ich", "bin", "gestern", "in Berlin", "angekommen."],
        coachingHint: {
          fr: "Trajet A->B -> bin (Col. 2) ... an·ge·kommen (Col. 4).",
          en: "A->B travel -> bin (Col. 2) ... an·ge·kommen (Col. 4).",
        },
      },
      {
        id: "uex_07_b",
        germanContextPrompt: "Im Büro: Hast du meine Nachricht gesehen?",
        visualSceneCues: [
          "[Ich habe]",
          "[Objekt : Ihre Nachricht · heute]",
          "[be- fest verbunden : bekommen]",
        ],
        promptTranslation: {
          fr: "J'ai reçu votre message aujourd'hui.",
          en: "I received your message today.",
        },
        targetGerman: "Ich habe Ihre Nachricht heute bekommen.",
        scrambledBricks: ["Ich", "habe", "Ihre Nachricht", "heute", "bekommen."],
        coachingHint: {
          fr: "be- est non accentué et soudé -> jamais de ge- (bekommen).",
          en: "be- is unstressed and welded -> never add ge- (bekommen).",
        },
      },
      {
        id: "uex_07_c",
        germanContextPrompt:
          "Was habt ihr am Samstagvormittag gemacht? [Wochenmarkt · Lebensmittel]",
        visualSceneCues: [
          "[Wir haben]",
          "[Zeit : am Samstag · Ort Wo : auf dem Markt]",
          "[ein + ge + kauft]",
        ],
        promptTranslation: {
          fr: "Nous avons fait l'épicerie au marché samedi.",
          en: "We did our grocery shopping at the market on Saturday.",
        },
        targetGerman: "Wir haben am Samstag auf dem Markt eingekauft.",
        scrambledBricks: ["Wir", "haben", "am Samstag", "auf dem Markt", "eingekauft."],
        coachingHint: {
          fr: "Temps (am Samstag) avant Lieu (auf dem Markt) + ein·ge·kauft en Col. 4.",
          en: "Time (am Samstag) before Place (auf dem Markt) + ein·ge·kauft in Col. 4.",
        },
      },
    ],
  },
  {
    id: "unit_08_social_health_v2_fluency",
    unitNumber: 8,
    track: "FOUNDATION_A1_A2",
    cefr: "A2",
    estimatedMinutes: 16,
    title: {
      fr: "Valence directe (anrufen/helfen), vie sociale et fluidité V2",
      en: "Direct Valency (anrufen/helfen), Social Plans & V2 Flow",
    },
    goal: {
      fr: "Enchaîner naturellement focus en Colonne 1, contrats de valence (dich anrufen, dir helfen) et invitations berlinoises.",
      en: "Flow effortlessly across fronted Column-1 topics, verb valency contracts (dich anrufen, dir helfen), and Berlin social plans.",
    },
    grammarModuleId: "mod_concept_valenz",
    unitCoachTip: {
      fr: "Avec l'Unité 8, tu boucles tout le socle A1-A2 en pensant directement avec la grille à 5 champs et les contrats de verbes allemands.",
      en: "Completing Unit 8 locks in your entire A1-A2 Berlin survival system through direct 5-field framing and German verb contracts.",
    },
    essentialLexemeIds: [
      "fnd_surv_social_treffen",
      "fnd_surv_health_apotheke",
      "fnd_glue_gern_schon_noch",
      "fnd_glue_und_aber_oder",
      "fnd_verb_werden",
      "lex_v_ausgehen_01",
      "lex_v_anrufen_01",
      "lex_n_termin_01",
    ],
    dialogueId: "dlg_berlin_spaeti_01",
    recommendedRootId: "root_v_gehen",
    practiceExercises: [
      {
        id: "uex_08_a",
        germanContextPrompt: "Freund fragt: Bist du heute im Büro und was machst du abends?",
        visualSceneCues: [
          "[Fokus 1 : Heute -> arbeite ich zu Hause]",
          "[aber Fokus 2 : heute Abend -> gehen wir aus]",
        ],
        promptTranslation: {
          fr: "Aujourd'hui je travaille à la maison, mais ce soir on sort.",
          en: "Today I work at home, but tonight we are going out.",
        },
        targetGerman: "Heute arbeite ich zu Hause, aber heute Abend gehen wir aus.",
        scrambledBricks: [
          "Heute",
          "arbeite ich",
          "zu Hause,",
          "aber heute Abend",
          "gehen wir",
          "aus.",
        ],
        coachingHint: {
          fr: "Heute en Col. 1 -> arbeite ich ; après aber (Pos. 0), heute Abend en Col. 1 -> gehen wir ... aus.",
          en: "Heute in Col. 1 -> arbeite ich; after aber (Pos. 0), heute Abend in Col. 1 -> gehen wir ... aus.",
        },
      },
      {
        id: "uex_08_b",
        germanContextPrompt:
          "Telefonat versprechen: [Valenz: jemanden (Akk.) an·rufen · Zeit: morgen früh]",
        visualSceneCues: [
          "[Ich + rufe]",
          "[Valenz Akkusativ : dich]",
          "[morgen früh + Klammer : an]",
        ],
        promptTranslation: {
          fr: "Je t'appelle demain matin.",
          en: "I will call you tomorrow morning.",
        },
        targetGerman: "Ich rufe dich morgen früh an.",
        scrambledBricks: ["Ich", "rufe", "dich", "morgen früh", "an."],
        coachingHint: {
          fr: "Contrat de valence de an·rufen = Accusatif direct « dich » (jamais dir).",
          en: "Valency contract of an·rufen = direct Accusative 'dich' + closing 'an'.",
        },
      },
      {
        id: "uex_08_c",
        germanContextPrompt: "Pause um 15 Uhr: Du lädst eine Kollegin spontan ins Café ein.",
        visualSceneCues: [
          "[Frage : Hast du]",
          "[Zeit : gleich]",
          "[Ausdruck : Lust auf + Akkusativ (einen Kaffee)?]",
        ],
        promptTranslation: {
          fr: "Ça te tente-tu de prendre un café tout de suite ?",
          en: "Do you feel like grabbing a coffee right now?",
        },
        targetGerman: "Hast du gleich Lust auf einen Kaffee?",
        scrambledBricks: ["Hast", "du", "gleich", "Lust", "auf einen Kaffee?"],
        coachingHint: {
          fr: "Lust haben auf + Accusatif masculin (einen Kaffee).",
          en: "Lust haben auf + masculine Accusative (einen Kaffee).",
        },
      },
    ],
  },

  // =========================================================================
  // TRACK 2: EXTENSION B1-B2 (UNITS 9 TO 12 - ADVANCED SYSTEM & PRO BERLIN)
  // =========================================================================
  {
    id: "unit_09_connectors_nebensatz",
    unitNumber: 9,
    track: "EXTENSION_B1_B2",
    cefr: "B1",
    estimatedMinutes: 16,
    title: {
      fr: "Aimants de subordonnée (weil, dass, ob) vs inversion (deshalb)",
      en: "Subordinating End-Magnets (weil, dass, ob) vs V2 Inverter (deshalb)",
    },
    goal: {
      fr: "Piloter la position du verbe entre Colonne 2 (deshalb) et Colonne 4 (weil, ob, dass) sans effort conscient.",
      en: "Steer the finite verb smoothly between Column 2 (deshalb) and Column 4 (weil, ob, dass).",
    },
    grammarModuleId: "mod_concept_tempus_ton",
    unitCoachTip: {
      fr: "Visualise la Colonne 2 : « ob / weil / dass » s'assoit dedans et pousse le verbe conjugué rejoindre la Colonne 4 (en ressoudant le préfixe : abfährt).",
      en: "Picture Column 2: 'ob / weil / dass' fills the Left Post, sliding the finite verb to Column 4 (welding separables: abfährt).",
    },
    essentialLexemeIds: [
      "lex_v_nachdenken_01",
      "lex_v_aufpassen_01",
      "lex_v_verstehen_01",
      "lex_adj_puenktlich_01",
      "lex_adj_eventuell_01",
    ],
    dialogueId: "dlg_berlin_ringbahn_01",
    recommendedRootId: "root_v_denken",
    practiceExercises: [
      {
        id: "uex_09_a",
        germanContextPrompt: "Am Gleis Ostkreuz: Indirekte Frage mit [ob -> Verb ans Ende!]",
        visualSceneCues: [
          "[Wissen Sie,]",
          "[Magnet : ob]",
          "[die S42 · hier]",
          "[wieder verschmolzen am Ende : abfährt?]",
        ],
        promptTranslation: {
          fr: "Savez-vous si le train S42 part ici ?",
          en: "Do you know whether the S42 departs here?",
        },
        targetGerman: "Wissen Sie, ob die S42 hier abfährt?",
        scrambledBricks: ["Wissen Sie,", "ob", "die S42", "hier", "abfährt?"],
        coachingHint: {
          fr: "ob repousse fährt en fin de phrase, où il se recolle à ab -> abfährt.",
          en: "ob pushes fährt to the end, snapping it back onto ab -> abfährt.",
        },
      },
      {
        id: "uex_09_b",
        germanContextPrompt: "Grund angeben mit [weil -> Verb ans Ende]: Starkregen in Berlin.",
        visualSceneCues: [
          "[Ich nehme die U-Bahn,]",
          "[Magnet : weil]",
          "[es heute stark]",
          "[Ende : regnet]",
        ],
        promptTranslation: {
          fr: "Je prends le métro parce qu'il pleut fort aujourd'hui.",
          en: "I am taking the U-Bahn because it is raining hard today.",
        },
        targetGerman: "Ich nehme die U-Bahn, weil es heute stark regnet.",
        scrambledBricks: ["Ich nehme", "die U-Bahn,", "weil", "es heute", "stark", "regnet."],
        coachingHint: {
          fr: "weil envoie le verbe conjugué « regnet » tout au bout.",
          en: "weil sends finite 'regnet' to the final slot.",
        },
      },
      {
        id: "uex_09_c",
        germanContextPrompt: "Folge ausdrücken mit [deshalb = Sitz 1 -> Verb sofort auf Sitz 2!]",
        visualSceneCues: [
          "[Es regnet stark,]",
          "[Sitz 1 : deshalb]",
          "[Sitz 2 : bleibe ich]",
          "[zu Hause]",
        ],
        promptTranslation: {
          fr: "Il pleut fort ; c'est pourquoi je reste à la maison.",
          en: "It is raining hard; therefore I am staying home.",
        },
        targetGerman: "Es regnet stark, deshalb bleibe ich zu Hause.",
        scrambledBricks: ["Es regnet stark,", "deshalb", "bleibe ich", "zu Hause."],
        coachingHint: {
          fr: "deshalb occupe la Col. 1 -> bleibe frappe dès la Col. 2.",
          en: "deshalb takes Col. 1 -> bleibe strikes right away in Col. 2.",
        },
      },
    ],
  },
  {
    id: "unit_10_clinic_prepositional_verbs",
    unitNumber: 10,
    track: "EXTENSION_B1_B2",
    cefr: "B1",
    estimatedMinutes: 16,
    title: {
      fr: "Clinique médicale et contrats à préposition fixe (warten auf, abhängen von)",
      en: "Medical Clinic & Fixed-Preposition Valency (warten auf, abhängen von)",
    },
    goal: {
      fr: "Activer d'un bloc les verbes à connecteur fixe (warten auf + Akk, abhängen von + Dat) en contexte médical berlinois.",
      en: "Fire verb + fixed-preposition contracts (warten auf + Akk, abhängen von + Dat) as one automatic unit.",
    },
    grammarModuleId: "mod_concept_valenz",
    unitCoachTip: {
      fr: "Stocke toujours le verbe avec son aimant de cas : [warten -> auf + den], [abhängen -> von + dem = vom].",
      en: "Always store the verb fused to its case connector: [warten -> auf + den], [abhängen -> von + dem = vom].",
    },
    essentialLexemeIds: [
      "lex_n_krankenversicherungskarte_01",
      "lex_v_abhaengen_01",
      "lex_v_zuhoeren_01",
      "lex_adj_erforderlich_01",
      "lex_adj_verfuegbar_01",
    ],
    dialogueId: "dlg_berlin_praxis_01",
    recommendedRootId: "root_v_warten",
    practiceExercises: [
      {
        id: "uex_10_a",
        germanContextPrompt:
          "Arztpraxis Empfang: [Dauer bis jetzt: Präsens + seit · Valenz: warten auf + Akk.]",
        visualSceneCues: [
          "[Ich warte]",
          "[Dauer : seit zwei Wochen]",
          "[Valenz : auf diesen Termin]",
        ],
        promptTranslation: {
          fr: "J'attends ce rendez-vous depuis deux semaines.",
          en: "I have been waiting two weeks for this appointment.",
        },
        targetGerman: "Ich warte seit zwei Wochen auf diesen Termin.",
        scrambledBricks: ["Ich", "warte", "seit zwei Wochen", "auf diesen Termin."],
        coachingHint: {
          fr: "Action toujours en cours = Présent + seit (Dat.) + warten auf + Acc. (diesen Termin).",
          en: "Ongoing state = Present + seit (Dat.) + warten auf + Acc. (diesen Termin).",
        },
      },
      {
        id: "uex_10_b",
        germanContextPrompt:
          "Empfang fragt nach der Karte der Krankenkasse (Perfekt: mit·bringen).",
        visualSceneCues: [
          "[Frage : Haben Sie]",
          "[Ihre Krankenversicherungskarte]",
          "[Klammer Ende : mitgebracht?]",
        ],
        promptTranslation: {
          fr: "Avez-vous apporté votre carte d'assurance maladie ?",
          en: "Did you bring your health insurance card along?",
        },
        targetGerman: "Haben Sie Ihre Krankenversicherungskarte mitgebracht?",
        scrambledBricks: ["Haben Sie", "Ihre", "Krankenversicherungskarte", "mitgebracht?"],
        coachingHint: {
          fr: "Haben Sie ouvre la tenaille, mit·ge·bracht la ferme.",
          en: "Haben Sie opens the bracket, mit·ge·bracht closes it.",
        },
      },
      {
        id: "uex_10_c",
        germanContextPrompt:
          "Wartezimmer: Dein Name kommt gleich dran (auf·rufen = Namen im Raum rufen).",
        visualSceneCues: [
          "[Die Ärztin]",
          "[Pos. 2 : ruft]",
          "[Sie · gleich]",
          "[Klammer Ende : auf]",
        ],
        promptTranslation: {
          fr: "La médecin vous appelle tout de suite.",
          en: "The doctor will call your name right away.",
        },
        targetGerman: "Die Ärztin ruft Sie gleich auf.",
        scrambledBricks: ["Die Ärztin", "ruft", "Sie", "gleich", "auf."],
        coachingHint: {
          fr: "auf·rufen (appeler un patient en salle d'attente) vs an·rufen (téléphoner).",
          en: "auf·rufen (call out your turn) vs an·rufen (phone call).",
        },
      },
    ],
  },
  {
    id: "unit_11_housing_dual_stress",
    unitNumber: 11,
    track: "EXTENSION_B1_B2",
    cefr: "B2",
    estimatedMinutes: 17,
    title: {
      fr: "Bail berlinois (Mietvertrag, Kaution) et préfixes à double accent",
      en: "Berlin Leases (Mietvertrag, Kaution) & Stress-Shift Prefixes",
    },
    goal: {
      fr: "Sentir physiquement la bascule d'accent entre préfixe détachable concret (úm·fahren) et radical soudé abstrait (um·fáh·ren, unter·schréi·ben).",
      en: "Feel the stress law between detachable physical prefixes (úm·fahren) and welded abstract stems (um·fáh·ren, unter·schréi·ben).",
    },
    grammarModuleId: "mod_concept_wortbildung",
    unitCoachTip: {
      fr: "Écoute où tombe le coup de voix : sur le radical (unter·SCHREI·ben, um·FAH·ren) = 100 % soudé en Colonne 2 !",
      en: "Listen for where the drumbeat falls: stem stress (unter·SCHREI·ben, um·FAH·ren) = 100% welded in Column 2!",
    },
    essentialLexemeIds: [
      "lex_n_mietvertrag_01",
      "lex_n_kaution_01",
      "lex_n_wohnungsgeberbestaetigung_01",
      "lex_v_unterschreiben_01",
      "lex_v_umfahren_sep_01",
      "lex_v_umfahren_insep_01",
    ],
    dialogueId: "dlg_berlin_wohnung_01",
    recommendedRootId: "root_v_schreiben",
    practiceExercises: [
      {
        id: "uex_11_a",
        germanContextPrompt:
          "Wohnungsübergabe: [unter·SCHREI·ben (Stammbetonung = fest verbunden!) · der Mietvertrag]",
        visualSceneCues: [
          "[Wir]",
          "[Pos. 2 fest : unterschreiben]",
          "[Zeit : morgen]",
          "[Akkusativ : den Mietvertrag]",
        ],
        promptTranslation: {
          fr: "Nous signons le bail demain.",
          en: "We are signing the lease tomorrow.",
        },
        targetGerman: "Wir unterschreiben morgen den Mietvertrag.",
        scrambledBricks: ["Wir", "unterschreiben", "morgen", "den Mietvertrag."],
        coachingHint: {
          fr: "unter·schréi·ben est accentué sur le radical -> reste soudé en Colonne 2.",
          en: "unter·schréi·ben stresses the stem -> stays welded in Column 2.",
        },
      },
      {
        id: "uex_11_b",
        germanContextPrompt:
          "Verkehrsmeldung auf der A100: [um·FAH·ren = um den Stau herumfahren (fest!)]",
        visualSceneCues: ["[Wir]", "[Pos. 2 fest : umfahren]", "[heute]", "[den Stau]"],
        promptTranslation: {
          fr: "Nous contournons le bouchon aujourd'hui.",
          en: "We are bypassing the traffic jam today.",
        },
        targetGerman: "Wir umfahren heute den Stau.",
        scrambledBricks: ["Wir", "umfahren", "heute", "den Stau."],
        coachingHint: {
          fr: "Trajectoire autour (um·fáh·ren) = soudé en Col. 2.",
          en: "Bypassing around (um·fáh·ren) = welded in Col. 2.",
        },
      },
      {
        id: "uex_11_c",
        germanContextPrompt: "Nebenkosten im Mietvertrag: [ÁN·passen = trennbar!]",
        visualSceneCues: [
          "[Wir]",
          "[Pos. 2 : passen]",
          "[die Vorauszahlung · jedes Jahr]",
          "[Ende : an]",
        ],
        promptTranslation: {
          fr: "Nous ajustons les versements anticipés chaque année.",
          en: "We adjust the advance payments every year.",
        },
        targetGerman: "Wir passen die Vorauszahlung jedes Jahr an.",
        scrambledBricks: ["Wir", "passen", "die Vorauszahlung", "jedes Jahr", "an."],
        coachingHint: {
          fr: "án·passen a l'accent sur le préfixe -> passen ... an.",
          en: "án·passen stresses the prefix -> passen ... an.",
        },
      },
    ],
  },
  {
    id: "unit_12_pro_audit_collocations",
    unitNumber: 12,
    track: "EXTENSION_B1_B2",
    cefr: "B2",
    estimatedMinutes: 18,
    title: {
      fr: "Allemand professionnel, audit/CPA et blocs Nom-Verbe",
      en: "Professional German, CPA/Audit & Noun-Verb Collocations",
    },
    goal: {
      fr: "Exprimer l'importance relative (wesentlich), les délais et les blocs professionnels (Bescheid geben) directement dans le cadre allemand.",
      en: "Express materiality (wesentlich), statutory deadlines, and pro collocations (Bescheid geben) directly in German.",
    },
    grammarModuleId: "mod_concept_tempus_ton",
    unitCoachTip: {
      fr: "Un bloc Nom-Verbe (Bescheid geben, infrage kommen) fonctionne exactement comme un préfixe séparable : le verbe tient la Col. 2 et le nom ferme la Col. 4 !",
      en: "A Noun-Verb chunk (Bescheid geben, infrage kommen) works just like a separable prefix: the verb holds Col. 2 while the partner noun closes Col. 4!",
    },
    essentialLexemeIds: [
      "lex_n_pruefungsbericht_01",
      "lex_n_jahresabschluss_01",
      "lex_n_kontoauszug_01",
      "lex_adj_wesentlich_01",
      "lex_adj_verbindlich_01",
      "lex_v_ueberweisen_01",
    ],
    dialogueId: "dlg_berlin_audit_01",
    recommendedRootId: "root_v_weisen",
    practiceExercises: [
      {
        id: "uex_12_a",
        germanContextPrompt:
          "Prüfungsmeeting Berlin-Mitte: [Abweichung < Wesentlichkeitsgrenze -> Adjektiv nach 'ist' unverändert!]",
        visualSceneCues: [
          "[Die Abweichung]",
          "[Wo : im Jahresabschluss]",
          "[ist]",
          "[nicht wesentlich]",
        ],
        promptTranslation: {
          fr: "L'écart dans les états financiers n'est pas significatif.",
          en: "The variance in the financial statements is not material.",
        },
        targetGerman: "Die Abweichung im Jahresabschluss ist nicht wesentlich.",
        scrambledBricks: ["Die Abweichung", "im Jahresabschluss", "ist", "nicht wesentlich."],
        coachingHint: {
          fr: "Après « ist », l'adjectif « wesentlich » reste invariable, précédé de « nicht ».",
          en: "After 'ist', predicate adjective 'wesentlich' stays uninflected, negated by 'nicht'.",
        },
      },
      {
        id: "uex_12_b",
        germanContextPrompt:
          "Rückmeldung zusagen: [Funktionsverbgefüge: jemandem (Dat.) Bescheid geben]",
        visualSceneCues: [
          "[Ich + gebe]",
          "[Dativ höflich : Ihnen]",
          "[morgen telefonisch]",
          "[Klammer Ende : Bescheid]",
        ],
        promptTranslation: {
          fr: "Je vous confirme le tout demain par téléphone.",
          en: "I will let you know tomorrow by phone.",
        },
        targetGerman: "Ich gebe Ihnen morgen telefonisch Bescheid.",
        scrambledBricks: ["Ich", "gebe", "Ihnen", "morgen telefonisch", "Bescheid."],
        coachingHint: {
          fr: "gebe (Col. 2) + Ihnen (Datif) ... + Bescheid (Col. 4).",
          en: "gebe (Col. 2) + Ihnen (Dative) ... + Bescheid (Col. 4).",
        },
      },
      {
        id: "uex_12_c",
        germanContextPrompt:
          "Statusbericht an Mandanten: [Perfekt: den Prüfungsbericht + fristgerecht + ein·reichen]",
        visualSceneCues: [
          "[Wir haben]",
          "[Akk. masc. : den Prüfungsbericht]",
          "[fristgerecht]",
          "[ein·ge·reicht]",
        ],
        promptTranslation: {
          fr: "Nous avons déposé le rapport d'audit dans les délais.",
          en: "We submitted the audit report within the deadline.",
        },
        targetGerman: "Wir haben den Prüfungsbericht fristgerecht eingereicht.",
        scrambledBricks: ["Wir", "haben", "den Prüfungsbericht", "fristgerecht", "eingereicht."],
        coachingHint: {
          fr: "haben (Col. 2) + den Prüfungsbericht (Acc.) + eingereicht (Col. 4).",
          en: "haben (Col. 2) + den Prüfungsbericht (Acc.) + eingereicht (Col. 4).",
        },
      },
    ],
  },
];
