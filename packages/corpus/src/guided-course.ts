import type { CourseUnit } from "./schemas";

export const COURSE_UNITS: CourseUnit[] = [
  // =========================================================================
  // TRACK 1: FOUNDATION A1-A2 (UNITS 1 TO 8 - COMPLETE BERLIN SURVIVAL)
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
      fr: "Prononcer les sons clés sans hésiter, tutoyer/vouvoyer au bon endroit et te présenter à un voisin à Berlin.",
      en: "Decode core German sounds cleanly, choose 'du' vs 'Sie', and introduce yourself to a Berlin neighbor.",
    },
    grammarModuleId: "mod_msl_sounds",
    unitCoachTip: {
      fr: "Commence toujours par écouter chaque brique à voix haute : ton oreille fixe l'orthographe régulière allemande 2x plus vite que la lecture silencieuse.",
      en: "Tap the speaker on every card first: pairing clean audio with German's regular spelling locks decoding twice as fast as silent reading.",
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
        promptTranslation: {
          fr: "Je suis du Canada et j'habite maintenant à Berlin.",
          en: "I am from Canada and live in Berlin now.",
        },
        targetGerman: "Ich bin aus Kanada und wohne jetzt in Berlin.",
        scrambledBricks: ["Ich", "bin", "aus Kanada", "und", "wohne", "jetzt", "in Berlin."],
        coachingHint: {
          fr: "Ordre simple : Ich + bin + origine, puis und + wohne + jetzt + lieu.",
          en: "Simple canonical order: Ich + bin + origin, then und + wohne + jetzt + place.",
        },
      },
      {
        id: "uex_01_b",
        promptTranslation: {
          fr: "Excusez-moi, parlez-vous anglais ? (vouvoiement poli)",
          en: "Excuse me, do you speak English? (polite formal)",
        },
        targetGerman: "Entschuldigung, sprechen Sie Englisch?",
        scrambledBricks: ["Entschuldigung,", "sprechen", "Sie", "Englisch?"],
        coachingHint: {
          fr: "Pour une question Oui/Non, le verbe « sprechen » passe directement devant « Sie ».",
          en: "For a Yes/No question, put conjugated 'sprechen' right in front of 'Sie'.",
        },
      },
      {
        id: "uex_01_c",
        promptTranslation: {
          fr: "J'apprends encore l'allemand.",
          en: "I am still learning German.",
        },
        targetGerman: "Ich lerne noch Deutsch.",
        scrambledBricks: ["Ich", "lerne", "noch", "Deutsch."],
        coachingHint: {
          fr: "« noch » (encore) se glisse juste après le verbe conjugué « lerne ».",
          en: "'noch' (still) sits right after the conjugated verb 'lerne'.",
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
      fr: "Commander au café, les 3 genres et dire non",
      en: "Ordering at a Cafe, the 3 Genders & Saying No",
    },
    goal: {
      fr: "Commander café, eau plate et petits pains, décoder der/die/das par la fin du mot et distinguer kein vs nicht.",
      en: "Order coffee, still water, and rolls, spot der/die/das via suffixes, and separate 'kein' from 'nicht'.",
    },
    grammarModuleId: "mod_pt2_svo_gender",
    unitCoachTip: {
      fr: "À Berlin, retiens « stilles Wasser » (eau plate) et « mit Karte » (par carte) : tu vas les utiliser dès ta première heure sur place.",
      en: "Lock in 'stilles Wasser' (still water) and 'mit Karte' (by card): you will use both within an hour of landing in Berlin.",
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
        promptTranslation: {
          fr: "Une eau plate pour emporter, s'il vous plaît.",
          en: "One still water to go, please.",
        },
        targetGerman: "Ein stilles Wasser zum Mitnehmen, bitte.",
        scrambledBricks: ["Ein", "stilles Wasser", "zum Mitnehmen,", "bitte."],
        coachingHint: {
          fr: "« das Wasser » est neutre -> « Ein stilles Wasser », suivi de « zum Mitnehmen ».",
          en: "'das Wasser' is neuter -> 'Ein stilles Wasser', followed by 'zum Mitnehmen'.",
        },
      },
      {
        id: "uex_02_b",
        promptTranslation: {
          fr: "Je n'ai malheureusement pas d'argent comptant.",
          en: "Unfortunately I have no cash.",
        },
        targetGerman: "Ich habe leider kein Bargeld.",
        scrambledBricks: ["Ich", "habe", "leider", "kein", "Bargeld."],
        coachingHint: {
          fr: "On nie le nom « Bargeld » (pas DE comptant) -> utilise « kein » plutôt que « nicht » !",
          en: "You are negating the noun 'Bargeld' ('no cash') -> choose 'kein'!",
        },
      },
      {
        id: "uex_02_c",
        promptTranslation: {
          fr: "Ici au coin de la rue, il y a une bonne boulangerie.",
          en: "Around the corner here, there is a good bakery.",
        },
        targetGerman: "Hier gibt es einen guten Bäcker.",
        scrambledBricks: ["Hier", "gibt es", "einen guten", "Bäcker."],
        coachingHint: {
          fr: "Après « Hier » en Position 1, le verbe « gibt » vient immédiatement en Position 2.",
          en: "After 'Hier' in Position 1, the verb 'gibt' strikes right away in Position 2.",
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
      fr: "Questions (W-Fragen), chiffres, prix et « halb drei »",
      en: "Questions (W-Words), Numbers, Prices & 'halb drei'",
    },
    goal: {
      fr: "Demander un prix, une heure ou un lieu, comprendre les nombres inversés (21 = 1-et-20) et répondre avec « doch! ».",
      en: "Ask prices, times, and locations, decode reversed two-digit numbers (21 = 1-and-20), and counter negatives with 'doch!'.",
    },
    grammarModuleId: "mod_pt5_v2_questions",
    unitCoachTip: {
      fr: "Ancrage anti-piège : « halb drei » = 2 h 30 (la moitié vers 3 h). Visualise l'aiguille qui monte VERS le chiffre annoncé !",
      en: "Trap-proof visual: 'halb drei' = 2:30 (halfway TOWARD 3). Picture the clock hand climbing toward the named hour!",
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
        promptTranslation: {
          fr: "Excusez-moi, combien coûte le billet ?",
          en: "Excuse me, how much does the ticket cost?",
        },
        targetGerman: "Entschuldigung, wie viel kostet das Ticket?",
        scrambledBricks: ["Entschuldigung,", "wie viel", "kostet", "das Ticket?"],
        coachingHint: {
          fr: "Mot interrogatif « wie viel » + verbe « kostet » immédiatement derrière.",
          en: "Question chunk 'wie viel' + conjugated verb 'kostet' immediately after.",
        },
      },
      {
        id: "uex_03_b",
        promptTranslation: {
          fr: "On se rejoint aujourd'hui à quatorze heures trente (2 h 30).",
          en: "We are meeting today at two-thirty.",
        },
        targetGerman: "Wir treffen uns heute um halb drei.",
        scrambledBricks: ["Wir", "treffen uns", "heute", "um halb drei."],
        coachingHint: {
          fr: "2 h 30 = « halb drei » (la moitié vers 3 h) précédé de « um » pour l'heure précise.",
          en: "2:30 = 'halb drei' (halfway to 3), introduced by 'um' for exact clock times.",
        },
      },
      {
        id: "uex_03_c",
        promptTranslation: {
          fr: "Quand part le prochain train ?",
          en: "When does the next train depart?",
        },
        targetGerman: "Wann fährt der nächste Zug ab?",
        scrambledBricks: ["Wann", "fährt", "der nächste Zug", "ab?"],
        coachingHint: {
          fr: "« Wann » en Siège 1, « fährt » en Siège 2, et le préfixe « ab » ferme la question !",
          en: "'Wann' in Seat 1, 'fährt' in Seat 2, and detachable 'ab' closes the bracket!",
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
      fr: "Pouvoir, vouloir, devoir : les 6 verbes modaux à l'épicerie",
      en: "Can, Would Like, Must: The 6 Modal Verbs & Groceries",
    },
    goal: {
      fr: "Former 30 % de tes phrases parlées sans effort grâce à la tenaille [Modal en Pos. 2 ... Verbe à l'infinitif à la fin].",
      en: "Build 30% of everyday spoken German effortlessly with the [Modal in Pos. 2 ... Raw Infinitive at End] bracket.",
    },
    grammarModuleId: "mod_pt4_satzklammer",
    unitCoachTip: {
      fr: "Les modaux sont un cadeau : tu conjugues seulement le petit modal (ich möchte / ich kann / ich muss), et l'action va tout au bout en -en sans jamais changer !",
      en: "Modals are a cheat code: conjugate only the short modal (ich möchte / ich kann / ich muss), and drop the action verb at the very end untouched!",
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
        promptTranslation: {
          fr: "Je voudrais commander un café pour emporter.",
          en: "I would like to order a coffee to go.",
        },
        targetGerman: "Ich möchte einen Kaffee zum Mitnehmen bestellen.",
        scrambledBricks: ["Ich", "möchte", "einen Kaffee", "zum Mitnehmen", "bestellen."],
        coachingHint: {
          fr: "Tenaille modale : « möchte » tient la Position 2 et « bestellen » ferme la phrase tout au bout.",
          en: "Modal bracket: 'möchte' holds Position 2 and raw 'bestellen' closes the end.",
        },
      },
      {
        id: "uex_04_b",
        promptTranslation: {
          fr: "Pouvez-vous dire ça plus lentement, s'il vous plaît ?",
          en: "Can you say that more slowly, please?",
        },
        targetGerman: "Können Sie das bitte langsamer sagen?",
        scrambledBricks: ["Können", "Sie", "das", "bitte langsamer", "sagen?"],
        coachingHint: {
          fr: "Question Oui/Non avec modal : « Können » en tête, et l'infinitif « sagen » tout à la fin.",
          en: "Yes/No modal question: 'Können' up front, raw infinitive 'sagen' at the very end.",
        },
      },
      {
        id: "uex_04_c",
        promptTranslation: {
          fr: "Est-ce que j'ai le droit de payer par carte ici ?",
          en: "May I pay by card here?",
        },
        targetGerman: "Darf ich hier mit Karte zahlen?",
        scrambledBricks: ["Darf", "ich", "hier", "mit Karte", "zahlen?"],
        coachingHint: {
          fr: "Permission = « Darf ich ... », et le verbe d'action « zahlen » tout au bout.",
          en: "Permission = 'Darf ich ...', with 'zahlen' closing the sentence.",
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
      fr: "Bouger en U-Bahn et multiplier ses mots par les préfixes",
      en: "Navigating the U-Bahn & Multiplying Words with Prefixes",
    },
    goal: {
      fr: "Te déplacer dans tout Berlin (einsteigen, umsteigen, aussteigen, ankommen, abfahren) et utiliser le Vrai Arbre 1-à-1.",
      en: "Ride any Berlin U-Bahn/S-Bahn line (einsteigen, umsteigen, aussteigen, ankommen, abfahren) and unlock the 1-to-1 Prefix Tree.",
    },
    grammarModuleId: "mod_pt4_satzklammer",
    unitCoachTip: {
      fr: "C'est ici que ton idée d'arbre prend toute sa puissance : maintenant que tu connais la tenaille, 1 racine + 5 préfixes te donne 5 verbes de transport d'un seul coup.",
      en: "Here is where your verb-tree superpower kicks in: now that you know the Sentence Bracket, 1 root + 5 spatial prefixes unlocks 5 transit verbs at once.",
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
        promptTranslation: {
          fr: "Le train part à huit heures.",
          en: "The train departs at eight o'clock.",
        },
        targetGerman: "Der Zug fährt um acht Uhr ab.",
        scrambledBricks: ["Der Zug", "fährt", "um acht Uhr", "ab."],
        coachingHint: {
          fr: "« ab·fahren » est séparable : « fährt » reste en Position 2 et « ab » ferme la tenaille.",
          en: "'ab·fahren' splits: 'fährt' holds Position 2 while 'ab' snaps to the end.",
        },
      },
      {
        id: "uex_05_b",
        promptTranslation: {
          fr: "On embarque ici et on change de ligne à Alexanderplatz.",
          en: "We board here and transfer at Alexanderplatz.",
        },
        targetGerman: "Wir steigen hier ein und steigen am Alex um.",
        scrambledBricks: ["Wir", "steigen", "hier", "ein", "und steigen", "am Alex", "um."],
        coachingHint: {
          fr: "Deux petites tenailles reliées par « und » : steigen ... ein, puis steigen ... um !",
          en: "Two crisp brackets linked by 'und': steigen ... ein, then steigen ... um!",
        },
      },
      {
        id: "uex_05_c",
        promptTranslation: {
          fr: "Allez tout droit ici, puis à gauche.",
          en: "Go straight ahead here and then left.",
        },
        targetGerman: "Gehen Sie hier geradeaus und dann links.",
        scrambledBricks: ["Gehen Sie", "hier", "geradeaus", "und dann", "links."],
        coachingHint: {
          fr: "Impératif poli : verbe « Gehen » + « Sie » tout au début.",
          en: "Polite imperative: verb 'Gehen' + 'Sie' right up front.",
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
      fr: "Quartier, vélo et boussole spatiale (Wohin vs Wo)",
      en: "Neighborhood Life, Bikes & Spatial Cases (Wohin vs Wo)",
    },
    goal: {
      fr: "Situer tout objet ou lieu sans hésiter entre mouvement (Wohin -> Accusatif den) et position immobile (Wo -> Datif dem).",
      en: "Place and locate anything effortlessly by contrasting boundary-crossing motion (Wohin -> den) vs static location (Wo -> dem).",
    },
    grammarModuleId: "mod_cl_cases_space",
    unitCoachTip: {
      fr: "Pose-toi une seule question visuelle : est-ce que je franchis une limite (A -> B = den) ou est-ce que je suis déjà posé sur place (immobile = dem/der) ?",
      en: "Ask one visual question: am I crossing into a space (A -> B = den), or already resting inside that zone (static = dem/der)?",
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
        promptTranslation: {
          fr: "Je pose la clé sur la table (mouvement vers la table).",
          en: "I put the key onto the table (movement onto surface).",
        },
        targetGerman: "Ich lege den Schlüssel auf den Tisch.",
        scrambledBricks: ["Ich", "lege", "den Schlüssel", "auf den Tisch."],
        coachingHint: {
          fr: "Mouvement Wohin ? -> Accusatif masculin « auf den Tisch » (et objet direct « den Schlüssel »).",
          en: "Wohin? boundary crossing -> masculine Accusative 'auf den Tisch'.",
        },
      },
      {
        id: "uex_06_b",
        promptTranslation: {
          fr: "La clé est posée sur la table (immobile).",
          en: "The key is lying on the table (static).",
        },
        targetGerman: "Der Schlüssel liegt auf dem Tisch.",
        scrambledBricks: ["Der Schlüssel", "liegt", "auf dem Tisch."],
        coachingHint: {
          fr: "Position immobile Wo ? -> Datif masculin « auf dem Tisch » !",
          en: "Static Wo? location -> masculine Dative 'auf dem Tisch'!",
        },
      },
      {
        id: "uex_06_c",
        promptTranslation: {
          fr: "La lumière avant ne s'allume plus.",
          en: "The front light no longer turns on.",
        },
        targetGerman: "Das Licht geht nicht mehr an.",
        scrambledBricks: ["Das Licht", "geht", "nicht mehr", "an."],
        coachingHint: {
          fr: "« an·gehen » (s'allumer) sépare « geht » en Pos. 2 et « an » à la toute fin.",
          en: "'an·gehen' (turn on) keeps 'geht' in Pos. 2 and sends 'an' to the end.",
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
      fr: "Raconter sa journée et son emménagement (Passé parlé Perfekt)",
      en: "Talking About Your Day & Moving In (Spoken Perfekt)",
    },
    goal: {
      fr: "Parler au passé comme un vrai Berlinois avec « habe / bin + Partizip II » et placer « -ge- » au bon endroit.",
      en: "Speak in the past tense like a Berliner using 'habe / bin + Partizip II' and wedge '-ge-' cleanly.",
    },
    grammarModuleId: "mod_pt4_satzklammer",
    unitCoachTip: {
      fr: "À l'oral à Berlin, oublie les longs tableaux de passé littéraire : « ich war » (j'étais) + « ich hatte » (j'avais) + le Perfekt (« ich habe gemacht / ich bin gefahren ») couvrent 98 % des conversations !",
      en: "In spoken Berlin German, skip literary past tables: 'ich war' (was) + 'ich hatte' (had) + Perfekt ('ich habe gemacht / ich bin gefahren') cover 98% of real life!",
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
        promptTranslation: {
          fr: "Je suis arrivé à Berlin hier.",
          en: "I arrived in Berlin yesterday.",
        },
        targetGerman: "Ich bin gestern in Berlin angekommen.",
        scrambledBricks: ["Ich", "bin", "gestern", "in Berlin", "angekommen."],
        coachingHint: {
          fr: "Déplacement A -> B = auxiliaire « bin », et -ge- se glisse dans « an·ge·kommen » tout au bout.",
          en: "A-to-B motion takes 'bin', and '-ge-' tucks inside 'an·ge·kommen' at the end.",
        },
      },
      {
        id: "uex_07_b",
        promptTranslation: {
          fr: "J'ai reçu votre courriel aujourd'hui.",
          en: "I received your email today.",
        },
        targetGerman: "Ich habe Ihre Nachricht heute bekommen.",
        scrambledBricks: ["Ich", "habe", "Ihre Nachricht", "heute", "bekommen."],
        coachingHint: {
          fr: "« be- » est inséparable : jamais de « ge- » (bekommen, pas gebekommen !).",
          en: "'be-' is inseparable: never add 'ge-' ('bekommen', never 'gebekommen'!).",
        },
      },
      {
        id: "uex_07_c",
        promptTranslation: {
          fr: "Nous avons fait l'épicerie au marché samedi.",
          en: "We did our grocery shopping at the market on Saturday.",
        },
        targetGerman: "Wir haben am Samstag auf dem Markt eingekauft.",
        scrambledBricks: ["Wir", "haben", "am Samstag", "auf dem Markt", "eingekauft."],
        coachingHint: {
          fr: "« ein·kaufen » est séparable -> « haben » en Pos. 2 et « ein·ge·kauft » tout au bout.",
          en: "'ein·kaufen' is separable -> 'haben' in Pos. 2 and 'ein·ge·kauft' at the end.",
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
      fr: "Sortir avec des amis, santé et fluidité V2 naturelle",
      en: "Social Plans, Pharmacy/Health & Natural V2 Flow",
    },
    goal: {
      fr: "Proposer une sortie (« Hast du Lust? »), gérer pharmacie/rendez-vous et commencer tes phrases par le temps ou le lieu avec l'inversion V2 automatique.",
      en: "Make social plans ('Hast du Lust?'), handle pharmacy/appointments, and start sentences naturally with time or place using automatic V2 inversion.",
    },
    grammarModuleId: "mod_pt5_v2_questions",
    unitCoachTip: {
      fr: "Une fois l'Unité 8 bouclée, tu possèdes tout le squelette A1-A2 de survie parlée à Berlin : tu peux engager, questionner, commander, te déplacer, raconter ta journée et socialiser.",
      en: "Finishing Unit 8 completes your entire A1-A2 spoken survival skeleton for Berlin: greetings, ordering, transit, spatial cases, spoken past, and social plans.",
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
        promptTranslation: {
          fr: "Aujourd'hui je travaille de la maison, mais ce soir nous sortons.",
          en: "Today I am working from home, but tonight we are going out.",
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
          fr: "Double inversion V2 : « Heute -> arbeite ich » et après aber, « heute Abend -> gehen wir ... aus » !",
          en: "Double V2 anchor: 'Heute -> arbeite ich', and after 'aber', 'heute Abend -> gehen wir ... aus'!",
        },
      },
      {
        id: "uex_08_b",
        promptTranslation: {
          fr: "Je t'appelle demain matin (sans préposition « à » !).",
          en: "I will call you tomorrow morning.",
        },
        targetGerman: "Ich rufe dich morgen früh an.",
        scrambledBricks: ["Ich", "rufe", "dich", "morgen früh", "an."],
        coachingHint: {
          fr: "Piège québécois : « an·rufen » prend directement « dich » (accusatif), jamais « à toi / dir » !",
          en: "'an·rufen' splits into 'rufe' (Pos. 2) + direct object 'dich' + 'an' at the end.",
        },
      },
      {
        id: "uex_08_c",
        promptTranslation: {
          fr: "Ça te tente-tu de prendre un café tantôt ?",
          en: "Do you feel like grabbing a coffee shortly?",
        },
        targetGerman: "Hast du gleich Lust auf einen Kaffee?",
        scrambledBricks: ["Hast", "du", "gleich", "Lust", "auf einen Kaffee?"],
        coachingHint: {
          fr: "Expression idiomatique berlinoise : « Lust haben auf + Accusatif (einen Kaffee) ».",
          en: "Natural idiom: 'Lust haben auf + Accusative (einen Kaffee)'.",
        },
      },
    ],
  },

  // =========================================================================
  // TRACK 2: EXTENSION B1-B2 (UNITS 9 TO 12 - ADVANCED NUANCE & PRO BERLIN)
  // =========================================================================
  {
    id: "unit_09_connectors_nebensatz",
    unitNumber: 9,
    track: "EXTENSION_B1_B2",
    cefr: "B1",
    estimatedMinutes: 16,
    title: {
      fr: "Expliquer pourquoi et nuancer (weil, dass, ob : verbe à la fin)",
      en: "Explaining Why & Nuance (weil, dass, ob: Verb-Final Clauses)",
    },
    goal: {
      fr: "Justifier tes choix et poser des questions indirectes polies (« Wissen Sie, ob... ») sans te tromper sur la place du verbe.",
      en: "Explain reasons and ask polite indirect questions ('Wissen Sie, ob...') with rock-solid verb-final placement.",
    },
    grammarModuleId: "mod_pt6_nebensatz_b1c1",
    unitCoachTip: {
      fr: "Extension B1 : dès que tu prononces « weil, dass, wenn, ob, obwohl », visualise un aimant au point final qui attire ton verbe conjugué tout au bout.",
      en: "B1 Extension: the moment you say 'weil, dass, wenn, ob, obwohl', picture a magnet on the period pulling your conjugated verb to the end.",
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
        promptTranslation: {
          fr: "Savez-vous si le train S42 part ici ?",
          en: "Do you know whether the S42 train departs here?",
        },
        targetGerman: "Wissen Sie, ob die S42 hier abfährt?",
        scrambledBricks: ["Wissen Sie,", "ob", "die S42", "hier", "abfährt?"],
        coachingHint: {
          fr: "« ob » attire « fährt » à la fin, où il se recolle à « ab » -> « abfährt » !",
          en: "'ob' pulls 'fährt' to the end, welding it back onto 'ab' -> 'abfährt'!",
        },
      },
      {
        id: "uex_09_b",
        promptTranslation: {
          fr: "Je prends le métro parce qu'il pleut fort aujourd'hui.",
          en: "I am taking the subway because it is raining hard today.",
        },
        targetGerman: "Ich nehme die U-Bahn, weil es heute stark regnet.",
        scrambledBricks: ["Ich nehme", "die U-Bahn,", "weil", "es heute", "stark", "regnet."],
        coachingHint: {
          fr: "Après « weil », le verbe conjugué « regnet » tombe en toute dernière position.",
          en: "After 'weil', the conjugated verb 'regnet' lands in the final slot.",
        },
      },
      {
        id: "uex_09_c",
        promptTranslation: {
          fr: "Il pleut fort ; c'est pourquoi je reste à la maison.",
          en: "It is raining hard; therefore I am staying home.",
        },
        targetGerman: "Es regnet stark, deshalb bleibe ich zu Hause.",
        scrambledBricks: ["Es regnet stark,", "deshalb", "bleibe ich", "zu Hause."],
        coachingHint: {
          fr: "Contrairement à « weil », « deshalb » occupe le Siège 1 -> verbe « bleibe » dès la Position 2 !",
          en: "Unlike 'weil', 'deshalb' sits in Seat 1 -> verb 'bleibe' strikes immediately in Position 2!",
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
      fr: "Clinique médicale, RAMQ/Krankenkasse et verbes à préposition",
      en: "Medical Clinic, Insurance & Fixed-Preposition Verbs",
    },
    goal: {
      fr: "Maîtriser les couples verbe + préposition fixe (warten auf, abhängen von, denken an) lors d'un rendez-vous médical.",
      en: "Master high-frequency verb + preposition pairs (warten auf, abhängen von, denken an) at a Berlin clinic.",
    },
    grammarModuleId: "mod_cl_cases_space",
    unitCoachTip: {
      fr: "Mémorise toujours ces verbes comme un seul bloc sonore : « warten auf + Akk » (attendre qqch), « abhängen von + Dat » (dépendre de).",
      en: "Store prepositional verbs as one fused audio chunk: 'warten auf + Akk' (wait for), 'abhängen von + Dat' (depend on).",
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
        promptTranslation: {
          fr: "J'attends ce rendez-vous depuis deux semaines.",
          en: "I have been waiting two weeks for this appointment.",
        },
        targetGerman: "Ich warte seit zwei Wochen auf diesen Termin.",
        scrambledBricks: ["Ich", "warte", "seit zwei Wochen", "auf diesen Termin."],
        coachingHint: {
          fr: "En allemand on utilise le présent avec « seit » pour une action toujours en cours + « warten auf + Accusatif ».",
          en: "Ongoing action uses German Present + 'seit' + 'warten auf + Accusative (diesen Termin)'.",
        },
      },
      {
        id: "uex_10_b",
        promptTranslation: {
          fr: "Avez-vous apporté votre carte d'assurance maladie ?",
          en: "Did you bring your health insurance card along?",
        },
        targetGerman: "Haben Sie Ihre Krankenversicherungskarte mitgebracht?",
        scrambledBricks: ["Haben Sie", "Ihre", "Krankenversicherungskarte", "mitgebracht?"],
        coachingHint: {
          fr: "« mit·bringen » -> participe irrégulier « mit·ge·bracht » en fermeture de tenaille.",
          en: "'mit·bringen' -> mixed participle 'mit·ge·bracht' closing the bracket.",
        },
      },
      {
        id: "uex_10_c",
        promptTranslation: {
          fr: "La médecin vous appelle tout de suite.",
          en: "The doctor will call your name right away.",
        },
        targetGerman: "Die Ärztin ruft Sie gleich auf.",
        scrambledBricks: ["Die Ärztin", "ruft", "Sie", "gleich", "auf."],
        coachingHint: {
          fr: "« auf·rufen » (appeler son tour en salle d'attente) vs « an·rufen » (téléphoner).",
          en: "'auf·rufen' = call out your turn in a waiting room (vs 'an·rufen' = phone someone).",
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
      fr: "Signer un bail (Mietvertrag, Kaution) et préfixes à double sens",
      en: "Signing a Lease (Mietvertrag, Kaution) & Dual-Stress Prefixes",
    },
    goal: {
      fr: "Négocier un bail et un dépôt de garantie à Berlin, et distinguer les préfixes qui changent de sens selon la syllabe accentuée (um-, über-, unter-).",
      en: "Navigate Berlin leases and security deposits while mastering stress-shifting prefixes (um-, über-, unter-).",
    },
    grammarModuleId: "mod_pt4_satzklammer",
    unitCoachTip: {
      fr: "Règle physique : sens concret/physique = accent sur le préfixe -> il se détache (úm·fahren = renverser) ; sens abstrait = accent sur le radical -> il reste soudé (um·fáh·ren = contourner).",
      en: "Physical law: literal disruption = stress on prefix -> splits (úm·fahren = knock over); abstract trajectory = stress on stem -> stays welded (um·fáh·ren = bypass).",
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
        promptTranslation: {
          fr: "Nous signons le bail demain.",
          en: "We are signing the lease tomorrow.",
        },
        targetGerman: "Wir unterschreiben morgen den Mietvertrag.",
        scrambledBricks: ["Wir", "unterschreiben", "morgen", "den Mietvertrag."],
        coachingHint: {
          fr: "« unter·schréi·ben » (signer) a l'accent sur le radical : il reste 100 % soudé en Position 2 !",
          en: "'unter·schréi·ben' (to sign) stresses the stem, so it stays welded in Position 2!",
        },
      },
      {
        id: "uex_11_b",
        promptTranslation: {
          fr: "Nous contournons le bouchon aujourd'hui (umfahren soudé).",
          en: "We are bypassing the traffic jam today (inseparable umfahren).",
        },
        targetGerman: "Wir umfahren heute den Stau.",
        scrambledBricks: ["Wir", "umfahren", "heute", "den Stau."],
        coachingHint: {
          fr: "Contourner = accent sur « fáh » -> inséparable (« Wir umfahren den Stau »).",
          en: "Bypassing = stem stress -> inseparable ('Wir umfahren den Stau').",
        },
      },
      {
        id: "uex_11_c",
        promptTranslation: {
          fr: "Nous ajustons les versements anticipés chaque année.",
          en: "We adjust the advance payments every year.",
        },
        targetGerman: "Wir passen die Vorauszahlung jedes Jahr an.",
        scrambledBricks: ["Wir", "passen", "die Vorauszahlung", "jedes Jahr", "an."],
        coachingHint: {
          fr: "« an·passen » (ajuster) est séparable : « passen » en Pos. 2 et « an » à la fin.",
          en: "'an·passen' (adjust) splits into 'passen' (Pos. 2) and 'an' at the end.",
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
      fr: "Allemand professionnel, CPA/finance et blocs Nom-Verbe",
      en: "Professional German, CPA/Finance & Noun-Verb Collocations",
    },
    goal: {
      fr: "Intervenir avec précision en réunion professionnelle ou d'audit à Berlin (wesentlich, Kontoauszug, Jahresabschluss, Bescheid geben).",
      en: "Communicate crisply in Berlin business and financial audit meetings (wesentlich, Kontoauszug, Jahresabschluss, Bescheid geben).",
    },
    grammarModuleId: "mod_pt6_nebensatz_b1c1",
    unitCoachTip: {
      fr: "En contexte CPA à Berlin : « wesentlich » = significatif (importance relative / materiality), « der Beleg » = la pièce justificative, et « abweichen von » = présenter un écart par rapport à.",
      en: "In Berlin CPA/audit contexts: 'wesentlich' = material, 'der Beleg' = supporting voucher, and 'abweichen von' = deviate/present a variance from.",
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
        promptTranslation: {
          fr: "L'écart dans les états financiers n'est pas significatif.",
          en: "The variance in the financial statements is not material.",
        },
        targetGerman: "Die Abweichung im Jahresabschluss ist nicht wesentlich.",
        scrambledBricks: ["Die Abweichung", "im Jahresabschluss", "ist", "nicht wesentlich."],
        coachingHint: {
          fr: "On nie l'adjectif « wesentlich » -> utilise « nicht wesentlich ».",
          en: "Negating the predicate adjective 'wesentlich' requires 'nicht'.",
        },
      },
      {
        id: "uex_12_b",
        promptTranslation: {
          fr: "Je vous confirme le tout demain par téléphone (Bescheid geben).",
          en: "I will let you know tomorrow by phone (Bescheid geben).",
        },
        targetGerman: "Ich gebe Ihnen morgen telefonisch Bescheid.",
        scrambledBricks: ["Ich", "gebe", "Ihnen", "morgen telefonisch", "Bescheid."],
        coachingHint: {
          fr: "Bloc Nom-Verbe : « gebe » en Position 2 et le nom partenaire « Bescheid » ferme la tenaille !",
          en: "Noun-Verb chunk: 'gebe' anchors Position 2 while 'Bescheid' closes the right bracket!",
        },
      },
      {
        id: "uex_12_c",
        promptTranslation: {
          fr: "Nous avons déposé le rapport dans les délais impartis.",
          en: "We submitted the report within the statutory deadline.",
        },
        targetGerman: "Wir haben den Prüfungsbericht fristgerecht eingereicht.",
        scrambledBricks: ["Wir", "haben", "den Prüfungsbericht", "fristgerecht", "eingereicht."],
        coachingHint: {
          fr: "Perfekt pro : « haben » en Position 2 + objet direct masculin « den Prüfungsbericht » + « eingereicht » à la fin.",
          en: "Spoken pro Perfekt: 'haben' in Pos. 2 + masculine Accusative 'den Prüfungsbericht' + 'eingereicht' at the end.",
        },
      },
    ],
  },
];
