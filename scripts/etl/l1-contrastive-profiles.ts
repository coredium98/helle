import type {
  LocalizedText,
  PartialLocalizedText,
  VowelLength,
} from "../../packages/corpus/src/schemas";

export interface RootL1Profile {
  frNatQc?: string;
  bridge: LocalizedText;
  spokenFr: string;
}

export const ROOT_L1_PROFILES: Readonly<Record<string, RootL1Profile>> = {
  kommen: {
    bridge: {
      fr: "Contraste québécois : au lieu d'employer « avoir » ou des verbes latins distincts (arriver, revenir, accompagner), l'allemand conjugue « kommen » avec « sein » (« ich bin gekommen » = je suis venu) et y greffe une brique spatiale.",
      en: "Germanic cognate: 'come' (kommen / kam / gekommen <-> come / came / come). Watch Perfekt auxiliary: German says 'ich bin gekommen' ('I am come'), never 'have'.",
    },
    spokenFr:
      "À l'oral à Berlin, on utilise toujours le Perfekt avec l'auxiliaire « ist » : « Er ist pünktlich gekommen » (« Il est arrivé à l'heure »).",
  },
  fahren: {
    frNatQc: "rouler, aller en auto, train ou métro",
    bridge: {
      fr: "Contraste québécois : au Québec on dit « aller à Québec » peu importe le transport ; l'allemand réserve « gehen » à la marche et exige « fahren » dès qu'il y a des roues ou des rails, avec l'auxiliaire « sein » (« ich bin gefahren »).",
      en: "Germanic cognate: 'fare' (as in wayfarer, airfare, thoroughfare). Single present 'ich fahre' covers both 'I drive/ride' and 'I am driving'; Perfekt takes 'ist' ('ich bin gefahren').",
    },
    spokenFr:
      "Au passé parlé, on emploie le Perfekt avec « ist » : « Wir sind mit der U-Bahn gefahren » (« On y est allés en métro »).",
  },
  gehen: {
    bridge: {
      fr: "Contraste québécois : « gehen » veut dire marcher à pied (ou fonctionner : « Ça marche ! » = « Es geht! »). Ne l'utilise jamais pour un voyage en auto ou en avion (« fahren / fliegen »).",
      en: "Germanic cognate: 'go'. Unlike American 'go to Berlin by train', German restricts literal 'gehen' to walking on foot (plus 'Wie geht es?' = 'How's it going?').",
    },
    spokenFr:
      "À l'oral, tout déplacement passé se dit au Perfekt avec « ist » : « Ich bin zu Fuß nach Hause gegangen » (« Je suis rentré à pied »).",
  },
  ziehen: {
    bridge: {
      fr: "Contraste québécois : une seule racine couvre « tirer » (avec « hat » : « tirer la porte ») et « déménager / migrer » (intransitif avec « ist » : « Wir sind nach Berlin gezogen »).",
      en: "Germanic cognate: 'tug / tow' (Grimm shift: German z- = English t-, -h- = -g-). Transitive 'pull' takes 'hat'; intransitive 'move house' takes 'ist'.",
    },
    spokenFr:
      "À Berlin, tu l'entendras constamment pour les déménagements au Perfekt : « Wann bist du nach Kreuzberg gezogen? » (« Quand as-tu déménagé à Kreuzberg ? »).",
  },
  laufen: {
    bridge: {
      fr: "Piège franco-québécois : « j'ai couru / j'ai marché » prend « avoir » en français, mais « laufen » prend « sein » au Perfekt (« ich bin gelaufen »). À Berlin, « laufen » veut très souvent simplement dire « marcher à pied » ou « bien se dérouler ».",
      en: "Germanic cognate: 'leap' (German au = Old English ea, f = p). In everyday Berlin German, 'laufen' usually means 'walk on foot' or 'run smoothly' ('Es läuft!' = 'It's going great!').",
    },
    spokenFr:
      "Très fréquent à Berlin pour dire « marcher » ou « bien rouler » : « Alles ist super gelaufen » (« Tout s'est super bien passé »).",
  },
  bringen: {
    bridge: {
      fr: "Contraste québécois : verbe mixte régulier-fort (« bringen / brachte / gebracht ») qui couvre à la fois « apporter » un objet et « reconduire » quelqu'un.",
      en: "Direct Germanic cognate: 'bring / brought / brought' <-> 'bringen / brachte / gebracht' (identical irregular consonant-vowel shift!).",
    },
    spokenFr:
      "À l'oral, on privilégie le Perfekt : « Ich habe Kaffee mitgebracht » (« J'ai apporté du café »).",
  },
  stehen: {
    bridge: {
      fr: "Contraste québécois : là où le français dit « c'est écrit dans le bail » ou « l'auto est devant », l'allemand dit « steht im Mietvertrag » (imprimé noir sur blanc) ou « steht vor der Tür » (posé debout sur ses roues).",
      en: "Direct Germanic cognate: 'stand / stood' <-> 'stehen / stand / gestanden'. German also uses 'stehen' for printed text ('Es steht im Vertrag' = 'It says in the lease').",
    },
    spokenFr:
      "Au passé parlé à Berlin, « stehen » accepte le Präteritum court (« es stand da ») autant que le Perfekt (« ich habe lange gestanden »).",
  },
  stellen: {
    bridge: {
      fr: "Paire géométrique causale : « stellen » = poser debout (mouvement Wohin -> Accusatif, régulier « stellte »), jumeau actif de « stehen » (être debout, statique Wo -> Datif).",
      en: "Germanic cognate: 'stall / place upright' (causative twin of 'stehen = stand', just as English 'set' is causative of 'sit'). Takes Accusative destination.",
    },
    spokenFr:
      "Toujours au Perfekt à l'oral : « Ich habe das Fahrrad in den Hof gestellt » (« J'ai mis le vélo dans la cour »).",
  },
  legen: {
    bridge: {
      fr: "Paire géométrique à plat : « legen » = coucher / déposer à plat (régulier « legte », Wohin -> Accusatif), à distinguer de « liegen » = être étendu à plat (statique Wo -> Datif).",
      en: "Direct Germanic cognate: American English transitive 'lay' ('lay the book down' = 'leg das Buch hin'), paired with intransitive 'liegen' ('lie').",
    },
    spokenFr:
      "À l'oral on emploie le Perfekt : « Ich habe den Schlüssel auf den Tisch gelegt » (« J'ai posé la clé sur la table »).",
  },
  setzen: {
    bridge: {
      fr: "Paire géométrique assise : « setzen » = asseoir ou fixer une limite/un texte (régulier « setzte », Wohin -> Accusatif) ; « sich setzen » = s'asseoir.",
      en: "Direct Germanic cognate: transitive 'set' (causative of 'sitzen = sit': German tz = English t). 'Setzen Sie sich!' = 'Have a seat!'",
    },
    spokenFr:
      "On utilise le Perfekt à l'oral : « Wir haben uns draußen hingesetzt » (« On s'est assis dehors »).",
  },
  sitzen: {
    bridge: {
      fr: "Position statique (Wo -> Datif) : « être assis » se dit en un seul verbe fort (« sitzen / saß / gesessen »), sans pronom réfléchi contrairement à « s'asseoir » (« sich setzen »).",
      en: "Direct Germanic cognate: intransitive 'sit / sat' <-> 'sitzen / saß / gesessen' (Grimm shift: German tz/ß = English t). Static location takes Dative ('auf dem Stuhl').",
    },
    spokenFr:
      "En Allemagne du Nord et à Berlin, « sitzen » forme son Perfekt avec « haben » : « Wir haben im Café gesessen » (« On était assis au café »).",
  },
  halten: {
    bridge: {
      fr: "Racine forte à tréma au présent (« du hältst, er hält ») qui veut dire à la fois « tenir dans sa main » et « s'arrêter » (pour un train ou un autobus : « Hält der Bus hier? »).",
      en: "Direct Germanic cognate: 'hold / held' <-> 'halten / hielt / gehalten' (German t = English d). Also used when transit stops: 'Dieser Zug hält am Ostkreuz.'",
    },
    spokenFr:
      "Omniprésent dans les transports berlinois au présent et au Perfekt : « Die S-Bahn hat nicht gehalten » (« Le train ne s'est pas arrêté »).",
  },
  hängen: {
    bridge: {
      fr: "Double mécanique : intransitif fort (« das Bild hing / hat gehangen » = le cadre était accroché, Datif) mais transitif régulier faible quand on accroche qqch (« ich hängte / habe gehängt », Accusatif).",
      en: "Direct Germanic cognate: 'hang / hung' (intransitive state: 'hing / gehangen' + Dative; transitive action of hanging an object or email attachment: 'hängte / gehängt' + Accusative).",
    },
    spokenFr:
      "Au bureau, son dérivé « anhängen » sert tous les jours pour les pièces jointes d'un courriel : « Ich habe die Datei angehängt ».",
  },
  sprechen: {
    bridge: {
      fr: "Mutation vocalique du radical au singulier (« ich spreche -> du sprichst, er spricht »). Pour « parler de qqch », utilise « sprechen über + Accusatif ».",
      en: "Germanic cognate: 'speak / spoke / spoken' <-> 'sprechen / sprach / gesprochen' (same 3-step Ablaut vowel melody e -> a -> o!).",
    },
    spokenFr:
      "Toujours au Perfekt dans la conversation : « Wir haben gestern darüber gesprochen » (« On s'en est parlé hier »).",
  },
  schreiben: {
    bridge: {
      fr: "Ablaut fort de classe I très régulier : « ei » [aï] au présent (« schreiben ») s'inverse en « ie » [i long] au passé (« schrieb / geschrieben »). Attention en dyslexie : l'ordre ei vs ie change le temps !",
      en: "Cognate via Latin/Germanic 'scribe / shrive'. Master Class I Ablaut pattern: 'ei' (eye) in present ('schreiben') flips to 'ie' (ee) in past ('schrieb / geschrieben').",
    },
    spokenFr:
      "À l'oral on emploie le Perfekt : « Ich habe dir eine Nachricht geschrieben » (« Je t'ai écrit un message »).",
  },
  denken: {
    bridge: {
      fr: "Verbe mixte (« denken / dachte / gedacht »). Pour « penser à qqn/qqch », l'allemand dit « denken an + Accusatif » (« Ich denke an dich »).",
      en: "Germanic cognate: 'think / thought / thought' <-> 'denken / dachte / gedacht' (Grimm shift: German d- = English th-, -cht = -ght!). 'Think of' = 'denken an + Acc'.",
    },
    spokenFr:
      "Très courant au Perfekt (« Das habe ich mir gedacht! » = « C'est bien ce que je pensais ! ») et au Präteritum court (« ich dachte »).",
  },
  weisen: {
    bridge: {
      fr: "Racine de classe I (« ei -> ie » : « weisen / wies / gewiesen ») qui forme tout le vocabulaire officiel et financier : « überweisen » (virer), « nachweisen » (démontrer), « der Ausweis » (pièce d'identité).",
      en: "Germanic cognate: 'wise / guide / point the way'. Powers high-value administrative verbs: 'überweisen' (wire money), 'beweisen' (prove), 'hinweisen' (point out).",
    },
    spokenFr:
      "Essentiel pour la banque et l'audit au Perfekt : « Ich habe die Miete schon überwiesen » (« J'ai déjà viré le loyer »).",
  },
  teilen: {
    bridge: {
      fr: "Régulier faible (« teilen / teilte / geteilt »). Donne aussi le nom « der Teil » (la partie) et le verbe formel « mitteilen » (communiquer une info).",
      en: "Germanic cognate: 'deal' (as in 'deal out cards': German t- = English d-). Regular weak verb ('teilte / geteilt').",
    },
    spokenFr:
      "S'emploie au Perfekt à l'oral : « Wir haben die Rechnung geteilt » (« On a séparé la facture »).",
  },
  rufen: {
    bridge: {
      fr: "Piège franco-québécois : contrairement à « appeler / téléphoner À quelqu'un », « rufen » et « anrufen » prennent l'Accusatif direct sans préposition (« Ich rufe dich an » = je t'appelle).",
      en: "Germanic cognate: Old English 'hrōpan' (roar / call out). Just like American English 'call someone', 'anrufen' takes a direct Accusative object ('Ich rufe dich an').",
    },
    spokenFr:
      "Toujours au Perfekt au téléphone : « Du hast mich angerufen? » (« Tu m'as appelé ? »).",
  },
  hören: {
    bridge: {
      fr: "Contraste québécois : « hören » = entendre ou écouter de la musique/un balado (+ Accusatif), tandis que « écouter quelqu'un » exige « zu·hören + Datif » (« Hör mir zu! »).",
      en: "Direct Germanic cognate: 'hear / heard' <-> 'hören / hörte / gehört'. Note: 'listen to a person' adds separable 'zu-' + Dative ('Ich höre dir zu').",
    },
    spokenFr:
      "On utilise le Perfekt à l'oral : « Hast du den Podcast schon gehört? » (« As-tu déjà écouté le balado ? »).",
  },
  wissen: {
    bridge: {
      fr: "Allié du français québécois : l'allemand distingue exactement « wissen » = savoir un fait ou une phrase (« ich weiß es nicht ») et « kennen » = connaître une personne ou un quartier ! Singulier irrégulier : « ich weiß, du weißt, er weiß ».",
      en: "Germanic cognate: 'wit / wisdom'. Unlike English 'know' (one verb for everything), German splits factual knowledge ('wissen': 'Ich weiß, wo...') from familiarity with people/places ('kennen').",
    },
    spokenFr:
      "À l'oral à Berlin, « wissen » préfère le Präteritum court : « Das wusste ich gar nicht! » (« Je ne savais pas ça pantoute ! »).",
  },
  lernen: {
    bridge: {
      fr: "Contraste québécois : « lernen » veut dire à la fois « apprendre » et « étudier / réviser pour un examen » (réserve « studieren » au fait d'être inscrit à l'université).",
      en: "Direct Germanic cognate: 'learn'. Watch usage: studying for a test or practicing German is 'lernen' ('studieren' means being enrolled in a university degree).",
    },
    spokenFr:
      "Au Perfekt dans la vie courante : « Wie lange hast du Deutsch gelernt? » (« Combien de temps as-tu appris l'allemand ? »).",
  },
  machen: {
    bridge: {
      fr: "Verbe passe-partout ultra-régulier (« machen / machte / gemacht »). Ses briques séparables remplacent quatre verbes français : « aufmachen » (ouvrir), « zumachen » (fermer), « anmachen » (allumer), « ausmachen » (éteindre).",
      en: "Direct Germanic cognate: 'make' (Grimm shift: German -ch- = English -k-). Covers both English 'make' and 'do' ('Mach dir keine Sorgen' = 'Don't worry').",
    },
    spokenFr:
      "Numéro 1 de l'oral berlinois au Perfekt : « Was hast du am Wochenende gemacht? » (« Qu'est-ce que t'as fait en fin de semaine ? »).",
  },
  lassen: {
    bridge: {
      fr: "Allié direct du français québécois « laisser » ET « faire faire » : « Ich lasse mein Rad reparieren » = « Je fais réparer mon vélo » ; « Ich habe den Schlüssel zu Hause gelassen » = « J'ai laissé ma clé à la maison ».",
      en: "Direct Germanic cognate: 'let' (Grimm shift: German -ss- = English -t-). Covers both 'let/leave behind' AND causative 'have something done' ('Ich lasse es prüfen' = 'I'm having it audited').",
    },
    spokenFr:
      "Au Perfekt parlé : « Ich habe meine Tasche im Büro gelassen » (« J'ai laissé mon sac au bureau »).",
  },
  arbeiten: {
    bridge: {
      fr: "Le radical se termine par « -t », donc on insère un « -e- » de confort phonétique : « du arbeitest, er arbeitet, gearbeitet ».",
      en: "Stem ends in '-t', so German inserts a cushion '-e-' before endings: 'du arbeitest, er arbeitet, gearbeitet' (just like English adds a syllable in 'waited').",
    },
    spokenFr:
      "S'emploie au Perfekt pour le passé, mais au présent avec « seit » si tu y travailles encore : « Ich arbeite seit Mai in Berlin » (« Je travaille à Berlin depuis mai »).",
  },
  bauen: {
    bridge: {
      fr: "Régulier faible (« bauen / baute / gebaut ») ; très productif au figuré avec ses préfixes : « aufbauen » (bâtir un réseau/projet), « abbauen » (réduire du stress ou des postes).",
      en: "Germanic cognate: 'booth / bower' (and related to 'build'). Regular weak verb ('baute / gebaut').",
    },
    spokenFr:
      "Toujours au Perfekt à l'oral : « Sie haben dort neue Wohnungen gebaut » (« Ils ont construit de nouveaux logements là-bas »).",
  },
  schlagen: {
    bridge: {
      fr: "Verbe fort (« du schlägst -> schlug -> geschlagen »). Dans la vie pro, ses dérivés sont pacifiques et très fréquents : « vorschlagen » (proposer), « nachschlagen » (vérifier dans un ouvrage).",
      en: "Germanic cognate: 'slay / slew / slain' (German -g- softened to English -y-). Everyday derivatives are constructive: 'vorschlagen' (suggest), 'nachschlagen' (look up).",
    },
    spokenFr:
      "Surtout utilisé via « vorschlagen » au Perfekt : « Wer hat diesen Termin vorgeschlagen? » (« Qui a proposé ce rendez-vous ? »).",
  },
  schalten: {
    bridge: {
      fr: "Racine technique régulière (« schaltet / geschaltet ») pour tout ce qui commute un circuit, un micro ou une vitesse (« einschalten / ausschalten »).",
      en: "Cognate with 'shift / switch'. Stem ends in '-t', taking cushion '-e-' ('er schaltet, geschaltet').",
    },
    spokenFr:
      "Au quotidien au Perfekt : « Hast du die Heizung ausgeschaltet? » (« As-tu fermé le chauffage ? »).",
  },
  drücken: {
    bridge: {
      fr: "Paire minimale cruciale avec tréma « ü » : « drücken » = appuyer physiquement sur un bouton ou serrer qqn dans ses bras (alors que « drucken » sans tréma = imprimer un document !).",
      en: " German cognate with 'thrust / press'. Crucial umlaut pair: 'drücken' (with ü) = physical push/hug ('Push' on Berlin doors = 'Drücken'!), whereas 'drucken' (plain u) = print.",
    },
    spokenFr:
      "Sur toutes les portes de commerce à Berlin, « Drücken » veut dire « Pousser » (et « Ziehen » = « Tirer ») !",
  },
  drucken: {
    bridge: {
      fr: "Sans tréma (« u » comme dans « toute ») : concerne uniquement l'impression papier ou numérique (« drucken / ausdrucken »), né des presses de Gutenberg.",
      en: "Plain 'u' (no umlaut): always means 'print' on paper ('ausdrucken' = 'print out'), historically split from 'drücken' (press type onto paper).",
    },
    spokenFr:
      "Indispensable pour l'administration berlinoise : « Ich habe das Formular zweimal ausgedruckt » (« J'ai imprimé le formulaire en deux copies »).",
  },
  treffen: {
    bridge: {
      fr: "Changement vocalique fort (« du triffst -> traf -> getroffen »). « Jdn. treffen » = rencontrer qqn ; « eine Entscheidung treffen » = prendre une décision.",
      en: "Strong Ablaut verb ('triffst / traf / getroffen'). Means both 'meet up with someone' and 'make a decision' ('eine Entscheidung treffen').",
    },
    spokenFr:
      "Au Perfekt dans la vie sociale : « Ich habe gestern Freunde in Neukölln getroffen » (« J'ai vu des amis à Neukölln hier »).",
  },
  führen: {
    bridge: {
      fr: "Régulier faible avec « ü » long (« führte / geführt »). Forme « das Gespräch führen » (mener l'entrevue) et « die Buchführung » (la comptabilité).",
      en: "Causative of 'fahren' ('make something travel -> lead / conduct / keep books'). Regular weak verb ('führte / geführt').",
    },
    spokenFr:
      "Très courant au bureau au Perfekt : « Wir haben ein gutes Gespräch geführt » (« On a eu un bon échange »).",
  },
  richten: {
    bridge: {
      fr: "Lié à « richtig » (juste / droit) et « die Richtung » (la direction). Sert à configurer un compte ou meubler un appart (« einrichten ») et à faire un rapport (« berichten »).",
      en: "Direct Germanic cognate: 'right' (set right / align / direct; compare 'recht / richtig'). Stem '-t' takes cushion '-e-' ('richtete / gerichtet').",
    },
    spokenFr:
      "Très utilisé au Perfekt : « Ich habe mein neues Konto eingerichtet » (« J'ai configuré mon nouveau compte »).",
  },
  geben: {
    bridge: {
      fr: "Mutation « e -> i » au singulier (« du gibst, er gibt »). Attention à l'expression « es gibt + Accusatif » = « il y a » (« Es gibt einen neuen Späti »).",
      en: "Direct Germanic cognate: 'give / gave / given' <-> 'geben / gab / gegeben' (Grimm shift: German -b- = English -v-). Also 'es gibt + Acc' = 'there is / there are'.",
    },
    spokenFr:
      "Au Perfekt pour « donner », mais souvent au Präteritum court pour « il y avait » : « Es gab kein Problem » (« Il n'y a eu aucun problème »).",
  },
  nehmen: {
    bridge: {
      fr: "Mutation courte au singulier (« ich nehme -> du nimmst, er nimmt » ; passé « nahm / genommen »). Le verbe n° 1 au restaurant, à la boulangerie et pour les transports (« den Bus nehmen »).",
      en: "Germanic root preserved in English 'nimble' (quick to grasp). Watch the short doubled '-mm-' in 'du nimmst, er nimmt' and past 'nahm / genommen'.",
    },
    spokenFr:
      "Au comptoir à Berlin : « Ich nehme einen Filterkaffee » (« Je vais prendre un café filtre »).",
  },
  kaufen: {
    bridge: {
      fr: "Régulier faible (« kaufte / gekauft »). Avec « ein- », « einkaufen » signifie spécifiquement « faire l'épicerie / magasiner ».",
      en: "Old Germanic trade cognate (related to English 'cheap / chapman' = merchant). Completely regular ('kaufte / gekauft').",
    },
    spokenFr:
      "Toujours au Perfekt à l'oral : « Ich habe fürs Abendessen eingekauft » (« J'ai fait l'épicerie pour le souper »).",
  },
  bieten: {
    bridge: {
      fr: "Verbe fort (« bieten / bot / geboten ») pour « offrir / proposer », très courant sous la forme « anbieten » (offrir un café, un poste ou un service).",
      en: "Direct Germanic cognate: 'bid' (as in 'bid at an auction' or 'offer': German -t- = English -d-, 'bieten / bot / geboten').",
    },
    spokenFr:
      "S'emploie au Perfekt à l'oral : « Die Firma hat mir einen Vertrag angeboten » (« L'entreprise m'a offert un contrat »).",
  },
  tragen: {
    bridge: {
      fr: "Couvre à la fois « porter un sac lourd », « porter des vêtements / lunettes » et « assumer des coûts » (« die Kosten tragen »). Tréma au singulier : « du trägst, er trägt ».",
      en: "Germanic cognate: 'drag / draw' (carry a load, wear clothes, or bear financial costs: 'du trägst -> trug -> getragen').",
    },
    spokenFr:
      "Au Perfekt dans le quotidien : « Wer hat die Kosten getragen? » (« Qui a assumé les frais ? »).",
  },
  fordern: {
    bridge: {
      fr: "Distinction visuelle majeure : « fordern » (sans tréma) = exiger / réclamer ; « fördern » (avec ö) = subventionner / promouvoir.",
      en: "Germanic cognate: 'further'. Watch the umlaut split: 'fordern' (plain o) = demand/require, whereas 'fördern' (with ö) = promote/subsidize.",
    },
    spokenFr:
      "Fréquent en finance et administration : « Das Amt hat einen Nachweis angefordert » (« Le bureau a réclamé une pièce justificative »).",
  },
  holen: {
    frNatQc: "aller chercher, ramasser",
    bridge: {
      fr: "Contraste québécois : « bringen » apporte qqch d'où tu es déjà, tandis que « holen » fait l'aller-retour pour « aller chercher / ramasser » (un café, un colis ou qqn à la gare avec « abholen »).",
      en: "Germanic cognate: 'haul'. Unlike 'bringen' (bring along from here), 'holen' means going somewhere to fetch/grab something and bring it back ('Ich hole uns Kaffee').",
    },
    spokenFr:
      "Ultra-fréquent à Berlin : « Ich hole schnell Brötchen » (« Je vais vite chercher des petits pains »).",
  },
  sehen: {
    bridge: {
      fr: "Mutation longue « e -> ie » au singulier (« du siehst, er sieht » ; passé « sah / gesehen »). Ses préfixes distinguent « ansehen » (regarder) et « aussehen » (avoir l'air).",
      en: "Direct Germanic cognate: 'see / saw / seen' <-> 'sehen / sah / gesehen' (note long 'ie' in 'du siehst, er sieht').",
    },
    spokenFr:
      "Au Perfekt à l'oral : « Hast du die neue Serie gesehen? » (« As-tu vu la nouvelle série ? »).",
  },
  schauen: {
    bridge: {
      fr: "Synonyme chaleureux et très courant de « regarder / jeter un coup d'œil » (« Schau mal! » = « Regarde donc ! »), parfaitement régulier (« schaute / geschaut »).",
      en: "Cognate with English 'show' (originally 'gaze / look closely': 'Schau mal!' = 'Take a look!'). Regular weak verb ('schaute / geschaut').",
    },
    spokenFr:
      "À l'oral à Berlin : « Ich schaue mir die Wohnung morgen an » (« Je visite l'appart demain »).",
  },
  finden: {
    bridge: {
      fr: "Comme au Québec (« Je trouve ça bon ! »), « finden » exprime autant le fait de retrouver un objet que de donner son opinion (« Ich finde Berlin toll ») !",
      en: "Direct Germanic cognate: 'find / found' <-> 'finden / fand / gefunden'. Also used constantly to express opinions: 'Ich finde das sinnvoll' ('I think that makes sense').",
    },
    spokenFr:
      "Toujours au Perfekt au passé : « Habt ihr schnell eine Wohnung gefunden? » (« Avez-vous trouvé un appart rapidement ? »).",
  },
  suchen: {
    bridge: {
      fr: "Contraste québécois : comme « chercher un appart » en français, « suchen » prend directement l'Accusatif (« Ich suche eine Wohnung », sans « für » !) ou « suchen nach + Datif ».",
      en: "Germanic cognate: 'seek / sought' <-> 'suchen' (Grimm shift: German -ch- = English -k-). Note: 'look for X' is direct 'X suchen' (never 'suchen für'!).",
    },
    spokenFr:
      "Au présent ou au Perfekt : « Ich habe überall meinen Schlüssel gesucht » (« J'ai cherché ma clé partout »).",
  },
  greifen: {
    bridge: {
      fr: "Ablaut fort de classe I avec consonne redoublée brève au passé : « greifen (long) -> griff / gegriffen (bref) ». Donne « begreifen » (saisir une idée) et « der Begriff » (la notion).",
      en: "Germanic cognate: 'grip / gripe' (Grimm shift: German -f- = English -p-). Notice vowel shortening in past: 'greifen -> griff / gegriffen'.",
    },
    spokenFr:
      "S'emploie au Perfekt à l'oral, souvent au figuré : « Die neuen Maßnahmen haben sofort gegriffen » (« Les nouvelles mesures ont agi tout de suite »).",
  },
  passen: {
    frNatQc: "fitter, convenir, faire l'affaire",
    bridge: {
      fr: "Allié direct du québécois « ça fitte / ça me va » : « Das passt! » veut dire à la fois qu'un vêtement est de la bonne taille, qu'une heure te convient (« Passt dir 14 Uhr? ») ou « Gardez la monnaie ! ».",
      en: "Cognate via French/Germanic 'pass / fit'. Berlin Swiss-army phrase 'Passt!' means 'Fits!', 'Works for me!' (scheduling), or 'Keep the change!' when paying.",
    },
    spokenFr:
      "Un des mots les plus utiles à Berlin : « Passt dir Dienstag? - Ja, passt super! » (« Mardi ça te va ? - Oui, parfait ! »).",
  },
  warten: {
    bridge: {
      fr: "Piège franco-québécois : en français on « attend l'autobus » directement, mais en allemand il faut obligatoirement « warten auf + Accusatif » (« Ich warte auf den Bus »).",
      en: "Germanic cognate: 'ward / watch'. Just like American English 'wait FOR the bus', German requires a preposition, specifically 'warten auf + Accusative' ('auf den Bus').",
    },
    spokenFr:
      "Si tu attends encore en ce moment, emploie le présent avec « seit » : « Ich warte schon seit zehn Minuten » (« J'attends depuis dix minutes »).",
  },
  brauchen: {
    bridge: {
      fr: "Plus simple qu'en français : là où on dit en quatre mots « avoir besoin d'un billet », l'allemand utilise un seul verbe transitif direct + Accusatif (« Ich brauche ein Ticket »).",
      en: "Germanic cognate: archaic English 'brook' (use/need). Direct transitive verb + Accusative: 'Ich brauche Ruhe' ('I need quiet').",
    },
    spokenFr:
      "Au quotidien au présent et au Perfekt : « Wir haben mehr Zeit gebraucht » (« On a eu besoin de plus de temps »).",
  },
  zeigen: {
    bridge: {
      fr: "Construction identique à « montrer qqch (Acc.) à qqn (Dat.) » : la personne au Datif précède l'objet défini (« Ich zeige dir den Weg »).",
      en: "Germanic cognate: 'token' (Grimm shift: German z- = English t-, -g- = -k-). Regular weak verb ('zeigte / gezeigt') taking Dative recipient + Accusative thing.",
    },
    spokenFr:
      "Toujours au Perfekt à l'oral : « Sie hat mir ihren Kiez gezeigt » (« Elle m'a fait visiter son quartier »).",
  },
  spielen: {
    bridge: {
      fr: "Plus simple qu'en français : aucun « jouer À » ni « jouer DE » ! On met le sport ou l'instrument directement sans préposition (« Hockey spielen, Klavier spielen »).",
      en: "Just like American English 'play soccer / play piano', German 'spielen' takes sports, games, and instruments directly with zero preposition ('Klavier spielen').",
    },
    spokenFr: "S'emploie au Perfekt : « Das spielt keine Rolle » (« Ça n'a pas d'importance »).",
  },
  essen: {
    bridge: {
      fr: "Mutation « e -> i » (« du isst, er isst ») et participe unique avec un « -g- » intercalé : « gegessen » ! (Et avec une majuscule : « das Essen » = le repas / la bouffe).",
      en: "Direct Germanic cognate: 'eat / ate / eaten' <-> 'essen / aß / gegessen' (Grimm shift: German -ss-/-ß = English -t-; note the extra '-g-' in 'ge-g-essen').",
    },
    spokenFr:
      "Toujours au Perfekt à l'oral : « Wir haben schon zu Abend gegessen » (« On a déjà soupé »).",
  },
  trinken: {
    bridge: {
      fr: "Mélodie vocalique « i -> a -> u » classique (« trinken / trank / getrunken »), mais régulier au présent (« du trinkst, er trinkt »).",
      en: "Direct Germanic cognate: 'drink / drank / drunk' <-> 'trinken / trank / getrunken' (Grimm shift: German t- = English d-, identical i-a-u Ablaut!).",
    },
    spokenFr:
      "Au Perfekt parlé : « Ich habe heute schon drei Kaffee getrunken » (« J'ai déjà bu trois cafés aujourd'hui »).",
  },
  schlafen: {
    bridge: {
      fr: "Tréma au singulier (« du schläfst, er schläft » ; passé « schlief / geschlafen »). « Dormir » prend « hat », mais « s'endormir » (changement d'état : « einschlafen ») bascule sur « ist » !",
      en: "Direct Germanic cognate: 'sleep / slept' <-> 'schlafen / schlief / geschlafen' (Grimm shift: German sch- = s-, -f- = -p-). State 'schlafen' takes 'hat'; change-of-state 'einschlafen' (fall asleep) takes 'ist'.",
    },
    spokenFr:
      "Question matinale typique au Perfekt : « Hast du gut geschlafen? » (« T'as-tu bien dormi ? »).",
  },
  binden: {
    bridge: {
      fr: "Même mélodie « i -> a -> u » que « finden » et « trinken » (« binden / band / gebunden »). Base de « verbinden » (relier) et « verbindlich » (ferme / officiel).",
      en: "Direct Germanic cognate: 'bind / bound' <-> 'binden / band / gebunden'. Root of 'die Verbindung' (transit or network connection) and 'verbindlich' (legally binding).",
    },
    spokenFr:
      "Surtout utilisé via « verbinden » au Perfekt : « Ich habe Sie mit der Abteilung verbunden » (« Je vous ai transféré au service »).",
  },
  schließen: {
    bridge: {
      fr: "Voyelle longue « ie » au présent (« du schließt », le radical finit déjà en « ß » donc on n'ajoute qu'un « -t » !) qui devient « o » bref au passé (« schloss / geschlossen »).",
      en: "Germanic cognate: 'slot' (bolt/close). Because stem 'schließ-' ends in 'ß', 'du' and 'er' merge into 'du schließt / er schließt'; past shortens to 'schloss / geschlossen'.",
    },
    spokenFr:
      "Clé pour les contrats (« einen Vertrag abschließen » = signer/conclure un contrat) et les horaires (« Die Bank hat um 16 Uhr geschlossen »).",
  },
};

export const PREFIX_PHRASAL_BRIDGES: Readonly<Record<string, { fr: string; en: string }>> = {
  "an-": {
    fr: "Brique séparable « an- » (contact / allumage / amorce) : elle porte l'accent tonique et se détache à la toute fin en principale V2.",
    en: "Separable particle 'an-' <-> English phrasal 'on / at / up' (stressed, splits to the end of V2 main clauses and snaps '-ge-' inside in Perfekt).",
  },
  "ab-": {
    fr: "Brique séparable « ab- » (départ / retrait / détachement) : s'envoie en fin de phrase principale V2 pour fermer la tenaille.",
    en: "Separable particle 'ab-' <-> English 'off / away' (departing from a point or detaching; splits to sentence-end in V2).",
  },
  "auf-": {
    fr: "Brique séparable « auf- » (vers le haut / ouverture complète) : remplace plusieurs préfixes français (« ouvrir, lever, noter »).",
    en: "Separable particle 'auf-' <-> English phrasal 'up / open' (e.g. stand up, write down/up, open up; splits in V2).",
  },
  "aus-": {
    fr: "Brique séparable « aus- » (sortie / extinction / exécution jusqu'au bout) : ferme le sens en fin de proposition V2.",
    en: "Separable particle 'aus-' <-> English phrasal 'out / off' (go out, print out, turn off, finish completely; splits in V2).",
  },
  "ein-": {
    fr: "Brique séparable « ein- » (entrée dans un espace ou mise en service) : le jumeau directionnel de la préposition « in ».",
    en: "Separable particle 'ein-' <-> English phrasal 'in / into' (board, move in, set up, switch on; splits in V2).",
  },
  "mit-": {
    fr: "Brique séparable « mit- » (accompagnement / participation) : transforme n'importe quelle action en « faire avec les autres ».",
    en: "Separable particle 'mit-' <-> English phrasal 'along / co-' (come along, bring along, collaborate; splits in V2).",
  },
  "vor-": {
    fr: "Brique séparable « vor- » (devant un public ou d'avance) : accentuée sur « vor- » et détachable en V2.",
    en: "Separable particle 'vor-' <-> English 'forward / ahead / pre-' (present before others or plan ahead; splits in V2).",
  },
  "nach-": {
    fr: "Brique séparable « nach- » (après coup / vérification / approfondissement) : détachable en fin de phrase V2.",
    en: "Separable particle 'nach-' <-> English 'after / double-check' (follow up, reflect deeply, look up; splits in V2).",
  },
  "zu-": {
    fr: "Brique séparable « zu- » (fermeture ou direction ciblée, entraîne très souvent le Datif !).",
    en: "Separable particle 'zu-' <-> English 'shut / toward' (close something or direct attention toward a Dative recipient).",
  },
  "zurück-": {
    fr: "Brique séparable « zurück- » (retour au point d'origine, équivalent du « re- » français mais détaché en fin de phrase !).",
    en: "Separable particle 'zurück-' <-> English phrasal 'back' (come back, drive back; splits cleanly in V2).",
  },
  "los-": {
    fr: "Brique séparable « los- » (déclenchement / départ immédiat : « Es geht los! » = « C'est parti ! »).",
    en: "Separable particle 'los-' <-> English 'off / get going' (signals the sudden start of motion).",
  },
  "vorbei-": {
    fr: "Brique séparable « vorbei- » (passer devant / faire un saut rapide chez quelqu'un).",
    en: "Separable particle 'vorbei-' <-> English phrasal 'by / past' (drop by, swing by).",
  },
  "kennen-": {
    fr: "Brique verbale séparable « kennen- » : se détache comme un préfixe (« Ich lerne Berlin kennen »).",
    en: "Separable verb-stem particle 'kennen-' (splits in V2: 'Wir lernen uns kennen' = 'We get to know each other').",
  },
  "statt-": {
    fr: "Brique nominale séparable « statt- » (du vieux nom « die Statt » = le lieu -> « avoir lieu »).",
    en: "Separable noun-origin particle 'statt-' ('take place': 'Das Treffen findet morgen statt').",
  },
  "hin-": {
    fr: "Brique directionnelle séparable « hin- » (de moi vers là-bas / pointer vers une cible).",
    en: "Separable directional particle 'hin-' (pointing away from the speaker toward a target).",
  },
  "bei-": {
    fr: "Brique séparable « bei- » (apporter sa part ou transmettre un savoir de proche en proche).",
    en: "Separable particle 'bei-' (contribute alongside or impart a skill).",
  },
  "be-": {
    fr: "Préfixe inséparable « be- » (jamais détaché, jamais de « -ge- » au Perfekt !) : rend le verbe directement transitif (+ Accusatif, sans préposition).",
    en: "Inseparable transitivizer 'be-' (cognate with English 'be-hold, be-speak'): welded in V2, ZERO '-ge-' in Perfekt, turns prepositional objects into direct Accusative objects.",
  },
  "ver-": {
    fr: "Préfixe inséparable « ver- » (soudé, zéro « -ge- ») : marque une transformation complète, l'écoulement du temps ou un écart.",
    en: "Inseparable prefix 'ver-' (cognate with English 'for-' in 'forbid, forget, forgive'): welded monobloc, ZERO '-ge-' in Perfekt.",
  },
  "er-": {
    fr: "Préfixe inséparable « er- » (soudé, zéro « -ge- ») : marque l'aboutissement concret ou la conquête d'un résultat.",
    en: "Inseparable achievement prefix 'er-': signals reaching an outcome or breakthrough; welded in V2, ZERO '-ge-' in Perfekt.",
  },
  "ent-": {
    fr: "Préfixe inséparable « ent- » (soudé, zéro « -ge- ») : marque l'émergence hors de ou le retrait.",
    en: "Inseparable prefix 'ent-' (emergence or removal): welded in V2, ZERO '-ge-' in Perfekt.",
  },
  "wider-": {
    fr: "Préfixe inséparable « wider- » (sans « e » après le i : opposition / contre, toujours soudé et sans « -ge- »).",
    en: "Inseparable prefix 'wider-' (cognate with English 'with-' in 'withstand / withhold' = against! Spelled without 'e', welded, ZERO '-ge-').",
  },
  "um-": {
    fr: "Préfixe à bascule « um- » : accentué (séparable, avec « -ge- ») = changement / renversement ; non accentué (inséparable, sans « -ge- ») = contourner tout autour.",
    en: "Dual-stress Wechselpräfix 'um-': stressed 'UM-' (separable, takes '-ge-') = switch/knock over; unstressed 'um-STEM' (inseparable, no '-ge-') = around/bypass.",
  },
  "über-": {
    fr: "Préfixe à bascule « über- » : accentué (séparable) = franchir physiquement ; non accentué (inséparable, sans « -ge- ») = sens abstrait (traduire, virer, omettre).",
    en: "Dual-stress Wechselpräfix 'über-' (<-> English 'over-'): stressed = literal physical crossing; unstressed = abstract (translate, wire funds, overlook: just like English 'overlook'!).",
  },
  "unter-": {
    fr: "Préfixe « unter- » : ici soudé et non accentué (inséparable, sans « -ge- » : signer au bas d'un document, converser).",
    en: "Prefix 'unter-' (<-> English 'under-'): when unstressed on the stem ('unterschreiben' = 'undersign/sign'), it stays welded with ZERO '-ge-'.",
  },
  "durch-": {
    fr: "Préfixe à bascule « durch- » : accentué (séparable, « durchgeschaut ») = parcourir de bout en bout ; non accentué (inséparable, « durchschaut ») = percer à jour.",
    en: "Dual-stress Wechselpräfix 'durch-' (<-> English 'through'): stressed = go/look all the way through; unstressed = see right through.",
  },
  "wieder-": {
    fr: "Préfixe à bascule « wieder- » (avec « ie » = de nouveau / en retour) : séparable au sens physique de rapporter, inséparable pour « répéter » (« wiederholt »).",
    en: "Dual-stress 'wieder-' (with 'ie' = back/again): separable when physically fetching back; inseparable when repeating verbally ('wiederholt').",
  },
};

/**
 * Overrides where specific derived verbs have high-leverage L1 contrasts,
 * authentic Québécois translations, or strictly L1-specific false friends.
 */
export const DERIVED_VERB_L1_OVERRIDES: Readonly<
  Record<
    string,
    {
      frNatQc?: string;
      bridge?: LocalizedText;
      falseFriend?: PartialLocalizedText;
    }
  >
> = {
  bekommen: {
    bridge: {
      fr: "Racine « kommen » + « be- » transitif : quelque chose « vient jusqu'à toi », d'où « recevoir / obtenir » (à l'oral berlinois on entend aussi très souvent « kriegen »).",
      en: "Think of English 'come by' something ('How did you come by tickets?'), NEVER 'become'! 'To become' in German is 'werden'.",
    },
    falseFriend: {
      en: "Major US English false friend: 'bekommen' means 'to get / receive', NEVER 'to become' (= werden).",
    },
  },
  übersehen: {
    bridge: {
      fr: "Le regard passe « par-dessus » (« über- » non accentué) sans s'arrêter : d'où « ne pas remarquer / laisser échapper une erreur » (sans « -ge- » : « ich habe das übersehen »).",
      en: "Exact structural twin of English 'overlook' (your gaze passes over a detail and misses it), NOT 'oversee' (= überwachen / leiten)!",
    },
    falseFriend: {
      en: "US English false friend: 'übersehen' means 'to overlook / miss a detail', NEVER 'to oversee / supervise' (= überwachen).",
    },
  },
  einkaufen: {
    frNatQc: "faire l'épicerie, magasiner",
    bridge: {
      fr: "Repère québécois : « einkaufen (gehen) » correspond exactement à « faire l'épicerie » (pour le magasinage de vêtements ou flâner dans les boutiques, Berlin dit plutôt « shoppen / bummeln »).",
      en: "Separable 'ein·kaufen' ('buy in' provisions) is the everyday verb for grocery shopping ('Wir kaufen fürs Wochenende ein').",
    },
  },
  anrufen: {
    frNatQc: "appeler au téléphone",
    bridge: {
      fr: "Piège franco-québécois n° 1 : on dit « téléphoner À quelqu'un », mais « anrufen » prend l'Accusatif direct sans aucune préposition (« Ich rufe dich morgen an », jamais « zu dir » ni « dir » !).",
      en: "Matches American English 'call someone up': takes a direct Accusative person ('Ich rufe dich an') with separable 'an' at the end.",
    },
    falseFriend: {
      fr: "Piège francophone : Accusatif direct sans préposition (« Ich rufe meinen Chef an » = j'appelle mon patron, jamais « an meinen Chef » ni le Datif).",
    },
  },
  zuhören: {
    bridge: {
      fr: "Piège franco-québécois : en français on « écoute quelqu'un » directement, mais « zuhören » exige le Datif (« Hör mir bitte kurz zu! » = Écoute-moi deux secondes !).",
      en: "Matches English 'listen TO someone': separable 'zu-' governs a Dative person ('Ich höre dir genau zu').",
    },
    falseFriend: {
      fr: "Piège de cas : gouverne toujours le Datif pour la personne écoutée (« Ich höre Ihnen zu », jamais « Sie »).",
    },
  },
  abfahren: {
    frNatQc: "partir (train, autobus, métro)",
    bridge: {
      fr: "Contraste québécois : s'emploie pour le départ d'un train, d'un autobus ou d'une auto (avec l'auxiliaire « ist » : « Der Bus ist gerade abgefahren »).",
      en: "Phrasal match: 'drive/pull off' (depart by vehicle or train; takes 'ist' in Perfekt: 'Der Zug ist abgefahren').",
    },
  },
  ankommen: {
    bridge: {
      fr: "Piège de cas : « arriver à Berlin / à la gare » est perçu comme un point d'ancrage statique (Wo -> Datif : « am Bahnhof ankommen », « in der Stadt ankommen ») et prend « ist » au Perfekt !",
      en: "Arrive at destination ('ist angekommen'). Watch two expressions: 'ankommen in/am + Dative' = arrive at; 'Es kommt darauf an' = 'It depends'!",
    },
  },
  aufstehen: {
    bridge: {
      fr: "Changement de position (« se lever du lit ou de sa chaise ») -> prend l'auxiliaire « ist » au Perfekt (« Ich bin um 7 Uhr aufgestanden ») !",
      en: "Exact phrasal cognate: 'stand up / get up out of bed'. Because your body changes state/position, Perfekt takes 'ist' ('Ich bin früh aufgestanden').",
    },
  },
  einschlafen: {
    bridge: {
      fr: "Changement d'état (« s'endormir ») : bascule sur l'auxiliaire « ist » (« Ich bin sofort eingeschlafen »), alors que « schlafen » (dormir) prend « hat » !",
      en: "Change-of-state 'fall asleep': switches auxiliary to 'ist' ('Er ist im Zug eingeschlafen'), unlike 'hat geschlafen'.",
    },
  },
  ausschlafen: {
    frNatQc: "faire la grasse matinée, dormir son saoul",
    bridge: {
      fr: "« aus- » = jusqu'au bout : dormir jusqu'à ne plus être fatigué (en fin de semaine : « Am Sonntag schlafe ich endlich aus »).",
      en: "Exact match for American English 'sleep in' (sleep all the way out until rested; takes 'hat ausgeschlafen').",
    },
  },
  vorbeischauen: {
    frNatQc: "passer faire un tour",
    bridge: {
      fr: "Tournure conviviale berlinoise pour « passer faire un saut chez qqn / au bureau » (prend « hat » au Perfekt : « Schau gern kurz vorbei! »).",
      en: "Exact match for American phrasal 'drop by / swing by' ('Er hat kurz im Büro vorbeigeschaut').",
    },
  },
  ausmachen: {
    bridge: {
      fr: "Double sens berlinois essentiel : 1) fermer/éteindre une lumière ou un appareil ; 2) fixer un rendez-vous (« Wollen wir einen Termin ausmachen? ») ; et « Das macht nichts aus » = « Ça ne dérange pas ».",
      en: "Triple everyday utility: 1) turn off a light/device, 2) set up an appointment ('einen Termin ausmachen'), 3) 'make a difference / matter' ('Macht es dir was aus?' = 'Do you mind?').",
    },
    falseFriend: {
      fr: "Polysémie clé : éteindre un appareil OU convenir d'un rendez-vous (« einen Termin ausmachen »).",
      en: "Do not confuse with English 'make out': in Berlin it means 'turn off', 'schedule an appointment', or 'matter/bother'.",
    },
  },
  vorstellen: {
    bridge: {
      fr: "Le cas change tout : « Ich stelle mich (Acc.) vor » = je me présente ; « Ich stelle mir (Dat.) das vor » = je m'imagine ça !",
      en: "Case switch changes meaning: 'Ich stelle mich (Acc.) vor' = I introduce myself; 'Stell dir (Dat.) vor!' = 'Imagine that!'",
    },
    falseFriend: {
      fr: "Vérifie le pronom : Accusatif (mich/dich) = présenter qqn ; Datif (mir/dir) = s'imaginer qqch.",
      en: "Reflexive case trap: Accusative 'mich' = introduce myself; Dative 'mir' = picture/imagine.",
    },
  },
  einstellen: {
    bridge: {
      fr: "Trois contextes fréquents : embaucher (« neue Leute einstellen »), ajuster un réglage technique, ou classer/arrêter une enquête.",
      en: "Three high-frequency meanings by object: hire staff ('Personal einstellen'), adjust settings ('die Sprache einstellen'), or halt/suspend ('das Verfahren einstellen').",
    },
    falseFriend: {
      fr: "Polysémie pro : embaucher du monde, ajuster un réglage, OU suspendre une procédure.",
      en: "Context-sensitive verb: hire employees, configure settings, OR discontinue proceedings.",
    },
  },
  umziehen: {
    bridge: {
      fr: "Sans pronom + « ist » = déménager d'appartement (« Wir sind nach Mitte umgezogen ») ; réfléchi + « hat » = changer de vêtements (« Ich habe mich schnell umgezogen »).",
      en: "Intransitive + 'ist' = move apartments ('Wir sind umgezogen'); reflexive + 'hat' = change clothes ('Ich habe mich umgezogen').",
    },
    falseFriend: {
      fr: "L'auxiliaire tranche le sens : « ist umgezogen » = a déménagé ; « hat sich umgezogen » = s'est changé.",
      en: "Auxiliary + reflexive split: 'ist umgezogen' = moved house; 'hat sich umgezogen' = changed outfits.",
    },
  },
  unterhalten: {
    frNatQc: "jaser, discuter, divertir",
    bridge: {
      fr: "Toujours inséparable (accent sur « -hal- », zéro « -ge- ») : « sich unterhalten (mit + Dat, über + Acc) » = jaser / converser.",
      en: "Inseparable (stress on '-hal-', no '-ge-'): reflexive 'sich unterhalten' = have a conversation/chat; non-reflexive = entertain or maintain.",
    },
    falseFriend: {
      fr: "« sich unterhalten » signifie discuter / jaser (inséparable : « wir haben uns gut unterhalten »).",
      en: "Do not translate literally as 'hold under': 'sich unterhalten' is the standard verb for chatting / conversing.",
    },
  },
  besuchen: {
    bridge: {
      fr: "Grâce à « be- », « rendre visite à quelqu'un » se construit sans aucune préposition : « Ich besuche meine Schwester » (et jamais « versuchen » qui veut dire essayer !).",
      en: "Transitivizer 'be-' + 'seek' -> 'visit' people, cities, or courses directly ('Ich besuche einen Kurs'). Never mix up with 'versuchen' ('try').",
    },
    falseFriend: {
      fr: "Paire souvent confondue : « besuchen » = rendre visite / suivre un cours ; « versuchen » = essayer.",
      en: "High-confusion pair: 'besuchen' = visit; 'versuchen' = try / attempt.",
    },
  },
  versuchen: {
    bridge: {
      fr: "Signifie « essayer / tenter » une action (« Ich versuche, auf Deutsch zu antworten » ; pour goûter un plat ou essayer un manteau, utilise « probieren / anprobieren »).",
      en: "Means 'try / attempt' an action ('es versuchen'); for tasting food or trying on clothes, German uses 'probieren / anprobieren' instead.",
    },
    falseFriend: {
      fr: "« versuchen » = tenter une action (pour goûter un plat ou essayer un vêtement : « probieren / anprobieren »).",
      en: "Use 'versuchen' for attempting an action, not tasting food ('probieren') or visiting ('besuchen').",
    },
  },
  ablegen: {
    bridge: {
      fr: "Au sens propre « enlever son manteau », et en allemand formel « eine Prüfung ablegen » (passer un examen) ou « Rechenschaft ablegen » (rendre des comptes).",
      en: "Literally 'lay off' (take off your coat), and formally 'eine Prüfung ablegen' (take/sit an official exam) or file documents away.",
    },
    falseFriend: {
      fr: "Collocation officielle : « eine Prüfung ablegen » = passer un examen ; « Rechenschaft ablegen » = rendre des comptes.",
      en: "Key formal collocations: 'eine Prüfung ablegen' = sit an exam; 'Rechenschaft ablegen' = render account.",
    },
  },
  anfordern: {
    bridge: {
      fr: "Très courant en audit et au Bürgeramt : « Unterlagen anfordern » = demander officiellement l'envoi de pièces justificatives.",
      en: "Standard professional/audit verb for formally requisitioning documents or records ('Belege anfordern').",
    },
    falseFriend: {
      fr: "Sans tréma : « anfordern » = réclamer un document ; « fördern » (avec ö) = subventionner ou encourager.",
      en: "No umlaut: 'anfordern' = request/requisition; 'fördern' (with ö) = fund/promote.",
    },
  },
  abhängen: {
    bridge: {
      fr: "Signifie « dépendre de » avec « von + Datif » (« Das hängt vom Wetter ab »). En argot berlinois, « abhängen » tout seul veut aussi dire « chiller / flâner » !",
      en: "Exact structural match to English 'depend' (Latin de-pendere = 'hang from' -> 'abhängen von + Dative'!). In casual slang, 'abhängen' also means 'hang out / chill'!",
    },
  },
  anhängen: {
    frNatQc: "joindre un fichier (courriel), accrocher",
    bridge: {
      fr: "Action transitive régulière faible (« hängte an / hat angehängt ») : le verbe standard pour mettre une pièce jointe dans un courriel (« der Anhang »).",
      en: "Transitive weak conjugation ('hängte an / hat angehängt'): standard office verb for attaching a file to an email ('im Anhang' = attached).",
    },
  },
};

export function buildL1PhoneticsTip(
  germanWord: string,
  vowelLength: VowelLength,
  separability: "SEPARABLE" | "INSEPARABLE" | "DUAL_STRESS",
  stressedSyllableIndex: number,
): LocalizedText {
  const lower = germanWord.toLowerCase();
  const frNotes: string[] = [];
  const enNotes: string[] = [];

  if (separability === "DUAL_STRESS") {
    if (stressedSyllableIndex === 0) {
      frNotes.push(
        "Frappe clairement le préfixe en 1re syllabe (c'est cet accent qui rend le verbe séparable).",
      );
      enNotes.push(
        "Hit the opening prefix hard: prefix stress physically unlocks the separable V2 split.",
      );
    } else {
      frNotes.push(
        "Glisse vite sur le préfixe et appuie sur le radical : le verbe reste soudé sans « -ge- ».",
      );
      enNotes.push(
        "Glide lightly over the prefix and punch the root stem (just like English 'overLOOK' or 'upHOLD').",
      );
    }
  }

  if (vowelLength === "SHORT") {
    frNotes.push(
      "Atout québécois : garde la voyelle du radical brève et relâchée (comme dans « vite », « toute » ou « tuque » au Québec).",
    );
    enNotes.push("Keep the stressed root vowel crisp and short before the consonant cluster.");
  } else if (vowelLength === "LONG") {
    frNotes.push(
      "Étire la voyelle longue et tendue du radical (le « h » muet ou « ie » allonge le son sans coupure).",
    );
    enNotes.push(
      "Hold a pure, steady long vowel without adding an American English '-ow' or '-ey' off-glide.",
    );
  } else {
    frNotes.push(
      "Fais glisser la diphtongue en une seule syllabe fluide (« ei » = aïe, « au » = aou, « eu/äu » = oï).",
    );
    enNotes.push(
      "Glide cleanly: German 'ei' always sounds like 'eye', 'au' like 'ow' in 'house', 'eu/äu' like 'oy'.",
    );
  }

  if (/(^|·)(ti|tu|tü|di|du|dü)/i.test(lower) || /(t|d)(i|u|ü)/i.test(lower)) {
    frNotes.push(
      "Piège québécois : prononce un « t » ou « d » sec contre les dents, sans affrication « ts / dz ».",
    );
  }

  if (
    /^h|([a-zäöüß]h[aäeioöuü])/i.test(lower) &&
    !/(ch|sch)/i.test(lower.replace(/^[a-z]*h/, "h"))
  ) {
    if (/^h|(ab|an|auf|aus|bei|ein|er|mit|nach|über|um|unter|ver|vor|wieder|zu)h/.test(lower)) {
      frNotes.push(
        "Expire franchement le « h » du radical (comme de la buée l'hiver, jamais muet).",
      );
    }
  }

  if (/^(an|ein|um)|en$/.test(lower)) {
    frNotes.push("Zéro voyelle nasale : fais sonner la consonne « n » ou « m » finale nettement.");
  }

  if (/z/.test(lower)) {
    frNotes.push("Le « z » allemand sonne toujours « ts » sec dès l'attaque.");
    enNotes.push(
      "German 'z' is always a sharp 'ts' (as in 'cats'), never a buzzing English '/z/'.",
    );
  }

  if (/w/.test(lower)) {
    enNotes.push(
      "German 'w' is pronounced like English 'v' (upper teeth lightly touching lower lip).",
    );
  }

  if (/^(vor|ver)/.test(lower)) {
    frNotes.push("Dans « vor- / ver- », le « v » se prononce « f » sourd.");
    enNotes.push("In native prefixes 'vor- / ver-', German 'v' is unvoiced 'f' ('for- / fer-').");
  }

  if (/[üö]/.test(lower)) {
    enNotes.push(
      "For 'ü / ö', round your lips as for 'oo / oh' while keeping your tongue forward for 'ee / ay'.",
    );
  }

  if (/ch/.test(lower) && !/sch/.test(lower)) {
    frNotes.push(
      "« ch » doux : au fond de la gorge après a/o/u, mais près du palais (comme « huile ») après e/i/ä/ö/ü.",
    );
    enNotes.push(
      "German 'ch' is a breathy friction (throat after a/o/u; soft palatal 'h' as in 'huge' after e/i/umlauts, never 'k').",
    );
  }

  if (/r/.test(lower) && enNotes.length < 3) {
    enNotes.push(
      "Keep your tongue tip down behind your lower teeth to avoid the American retroflex 'r' ('-er' softens to '-uh').",
    );
  }

  return {
    fr: frNotes.slice(0, 2).join(" "),
    en: enNotes.slice(0, 2).join(" "),
  };
}

export function buildDerivedVerbL1Bridge(
  verb: string,
  rootKey: string,
  prefixClean: string,
  auxiliary: "hat" | "ist" | "hat/ist",
  valency: string,
): LocalizedText {
  const override = DERIVED_VERB_L1_OVERRIDES[verb];
  if (override?.bridge) {
    return override.bridge;
  }

  const rootProfile = ROOT_L1_PROFILES[rootKey];
  const pfxBridge = PREFIX_PHRASAL_BRIDGES[prefixClean] ?? {
    fr: `Préfixe « ${prefixClean} » combiné à la racine « ${rootKey} ».`,
    en: `Prefix '${prefixClean}' combined with root '${rootKey}'.`,
  };

  const auxNoteFr =
    auxiliary === "ist"
      ? " Prend l'auxiliaire « ist » au Perfekt (déplacement ou changement d'état, contrairement à « avoir » en français)."
      : valency.includes("+ Dat") && !valency.includes("/")
        ? ` Attention au cas : gouverne « ${valency} » en allemand.`
        : "";

  const auxNoteEn =
    auxiliary === "ist"
      ? " Uses 'ist' (not 'hat') in Perfekt because it encodes motion or a change of state."
      : valency !== "intransitiv" && valency !== "+ Akk"
        ? ` Watch government: '${valency}'.`
        : "";

  const enRootSnippet = rootProfile
    ? rootProfile.bridge.en.split(".")[0] + "."
    : `Built on root '${rootKey}'.`;

  return {
    fr: `${pfxBridge.fr}${auxNoteFr}`,
    en: `${pfxBridge.en} ${enRootSnippet}${auxNoteEn}`,
  };
}
