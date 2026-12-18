import type { FrenchClauseTriple } from "./clause-fr-part1";

export const CLAUSE_FR_PART_2: Record<string, FrenchClauseTriple> = {
  zuhören: {
    h: {
      nat: "Les élèves écoutent attentivement l'enseignant.",
      lit: "Les élèves entendent vers l'enseignant orienté [zu].",
    },
    p: {
      nat: "Tu ne m'as pas du tout écouté.",
      lit: "Tu n'as à-moi pas du tout orienté-entendu [zu-ge-hört].",
    },
    n: {
      nat: "Il est important d'écouter attentivement.",
      lit: "Il est important qu'on exactement orienté-entende [zuhört].",
    },
  },
  anbieten: {
    h: {
      nat: "Il lui propose un café.",
      lit: "Il offre à-lui un café au-contact [an].",
    },
    p: {
      nat: "Elle a proposé son aide.",
      lit: "Elle a de l'aide proposée [an-ge-boten].",
    },
    n: {
      nat: "C'est gentil que tu proposes ton aide.",
      lit: "Bien que tu ton aide proposes [anbietest].",
    },
  },
  verbieten: {
    h: {
      nat: "La loi interdit le stationnement.",
      lit: "La loi interdit [verbietet] le stationnement.",
    },
    p: {
      nat: "Il a interdit cela.",
      lit: "Il a cela interdit [verboten, sans ge-].",
    },
    n: {
      nat: "Je sais que cela est interdit.",
      lit: "Je sais qu'on cela interdit [verbietet].",
    },
  },
  ausführen: {
    h: {
      nat: "Il exécute l'ordre.",
      lit: "Il mène l'ordre jusqu'au-bout [aus].",
    },
    p: {
      nat: "Ils ont mis le plan à exécution.",
      lit: "Ils ont le plan exécuté [aus-ge-führt].",
    },
    n: {
      nat: "Il faut mener ce travail à bien.",
      lit: "Il est nécessaire qu'on le travail exécute [ausführt].",
    },
  },
  einführen: {
    h: {
      nat: "La ville instaure de nouvelles règles.",
      lit: "La ville introduit de nouvelles règles dedans [ein].",
    },
    p: {
      nat: "Ils ont lancé le produit.",
      lit: "Ils ont le produit dedans-introduit [ein-ge-führt].",
    },
    n: {
      nat: "Il explique comment déployer le système.",
      lit: "Il explique comment on le système dedans-introduit [einführt].",
    },
  },
  beitragen: {
    h: {
      nat: "Chacun contribue au projet.",
      lit: "Chacun porte vers le projet en-apport [bei].",
    },
    p: {
      nat: "Il y a largement contribué.",
      lit: "Il a beaucoup à-cela en-apport-porté [bei-ge-tragen].",
    },
    n: {
      nat: "Je me réjouis que tu y contribues.",
      lit: "Je me réjouis que tu à-cela en-apport-portes [beiträgst].",
    },
  },
  übertragen: {
    h: {
      nat: "La chaîne retransmet le match en direct.",
      lit: "L'émetteur transfère [überträgt] le match en direct.",
    },
    p: {
      nat: "Ils ont cédé les droits.",
      lit: "Ils ont les droits transféré [übertragen, sans ge-].",
    },
    n: {
      nat: "Il est essentiel de transférer les données.",
      lit: "Important est qu'on les données transfère [überträgt].",
    },
  },
  vorschlagen: {
    h: {
      nat: "Elle propose une solution.",
      lit: "Elle avance une solution devant [vor].",
    },
    p: {
      nat: "Il a suggéré une réunion.",
      lit: "Il a une rencontre devant-proposée [vor-ge-schlagen].",
    },
    n: {
      nat: "J'approuve ce que tu suggères.",
      lit: "J'approuve ce que tu devant-proposes [vorschlägst].",
    },
  },
  nachschlagen: {
    h: {
      nat: "Il cherche le mot dans l'ouvrage.",
      lit: "Il consulte le mot dans le livre en-vérification [nach].",
    },
    p: {
      nat: "J'ai vérifié le terme dans le dictionnaire.",
      lit: "J'ai le terme en-vérification-cherché [nach-ge-schlagen].",
    },
    n: {
      nat: "Attends que je vérifie dans le dictionnaire.",
      lit: "Attends jusqu'à ce que je cela au dictionnaire vérifie [nachschlage].",
    },
  },
  erfinden: {
    h: {
      nat: "L'ingénieur invente une nouvelle machine.",
      lit: "L'ingénieur crée-par-découverte [erfindet] une nouvelle machine.",
    },
    p: {
      nat: "Qui a inventé la roue ?",
      lit: "Qui a la roue inventé [erfunden, sans ge-] ?",
    },
    n: {
      nat: "Il raconte une histoire qu'il invente de toutes pièces.",
      lit: "Il raconte une histoire qu'il invente [erfindet].",
    },
  },
  stattfinden: {
    h: {
      nat: "La réunion a lieu à 10 h.",
      lit: "La rencontre trouve lieu [statt] à 10 h.",
    },
    p: {
      nat: "Le match a eu lieu hier.",
      lit: "Le match a hier lieu-trouvé [statt-ge-funden].",
    },
    n: {
      nat: "Je sais que la conférence a lieu demain.",
      lit: "Je sais que la conférence demain lieu-trouve [stattfindet].",
    },
  },
  anrufen: {
    h: {
      nat: "Il téléphone à sa mère.",
      lit: "Il appelle sa mère en-ligne [an].",
    },
    p: {
      nat: "Je t'ai appelé trois fois.",
      lit: "Je t'ai trois-fois en-ligne-appelé [an-ge-rufen].",
    },
    n: {
      nat: "Dis-lui de m'appeler.",
      lit: "Dis-lui qu'il m'en-ligne-appelle [anruft].",
    },
  },
  abrufen: {
    h: {
      nat: "Le serveur récupère les données.",
      lit: "Le serveur appelle les données en-extraction [ab].",
    },
    p: {
      nat: "Il a consulté ses messages.",
      lit: "Il a les messages en-extraction-appelés [ab-ge-rufen].",
    },
    n: {
      nat: "Il faut que le système récupère les données.",
      lit: "Important est que le système les données récupère [abruft].",
    },
  },
  ablegen: {
    h: {
      nat: "Il retire son manteau.",
      lit: "Il dépose son manteau de-côté [ab].",
    },
    p: {
      nat: "Elle a passé l'examen.",
      lit: "Elle a l'examen déposé-officiellement [ab-ge-legt].",
    },
    n: {
      nat: "Il est content de passer l'examen.",
      lit: "Il se réjouit qu'il l'examen passe [ablegt].",
    },
  },
  überlegen: {
    h: {
      nat: "Il pèse soigneusement sa réponse.",
      lit: "Il soupèse [überlegt] sa réponse exactement.",
    },
    p: {
      nat: "J'y ai bien réfléchi.",
      lit: "J'ai pour-moi cela bien réfléchi [überlegt, sans ge-].",
    },
    n: {
      nat: "Donne-moi un instant pendant que j'y réfléchis.",
      lit: "Donne-moi du temps pendant que je cela pour-moi soupèse [überlege].",
    },
  },
  aufbauen: {
    h: {
      nat: "Il monte la tente.",
      lit: "Il construit la tente vers-le-haut [auf].",
    },
    p: {
      nat: "Nous avons monté la table.",
      lit: "Nous avons la table vers-le-haut-montée [auf-ge-baut].",
    },
    n: {
      nat: "Il m'aide pour que nous montions la tente.",
      lit: "Il m'aide afin que nous la tente montions [aufbauen].",
    },
  },
  abbauen: {
    h: {
      nat: "Les ouvriers démontent la scène.",
      lit: "Les ouvriers construisent la scène en-retrait [ab].",
    },
    p: {
      nat: "Il a évacué le stress.",
      lit: "Il a le stress réduit [ab-ge-baut].",
    },
    n: {
      nat: "Après le concert, il faut tout démonter.",
      lit: "Après le concert doit-on tout démonter [abbauen].",
    },
  },
  verbinden: {
    h: {
      nat: "La route relie les localités.",
      lit: "La route relie [verbindet] les lieux.",
    },
    p: {
      nat: "J'ai connecté les appareils.",
      lit: "J'ai les appareils connecté [verbunden, sans ge-].",
    },
    n: {
      nat: "Il montre comment brancher les câbles.",
      lit: "Il montre comment on les câbles relie [verbindet].",
    },
  },
  betreffen: {
    h: {
      nat: "La loi concerne tous les citoyens.",
      lit: "La loi touche-directement [betrifft] tous les citoyens.",
    },
    p: {
      nat: "Le sujet a touché beaucoup de personnes.",
      lit: "Le sujet a beaucoup de gens touché [betroffen, sans ge-].",
    },
    n: {
      nat: "Je sais que cela concerne ton travail.",
      lit: "Je sais que ceci ton travail touche [betrifft].",
    },
  },
  eintreffen: {
    h: {
      nat: "Le train arrive à l'heure.",
      lit: "Le train atteint la cible à l'heure dedans [ein].",
    },
    p: {
      nat: "Les invités sont arrivés sur place.",
      lit: "Les invités sont dedans-arrivés [ein-ge-troffen].",
    },
    n: {
      nat: "Préviens-moi dès que la marchandise arrive.",
      lit: "Dis-moi dès que la marchandise dedans-arrive [eintrifft].",
    },
  },
  abschließen: {
    h: {
      nat: "Il ferme la porte à clé.",
      lit: "Il verrouille la porte complètement [ab].",
    },
    p: {
      nat: "Elle a terminé ses études.",
      lit: "Elle a ses études clôturées [ab-ge-schlossen].",
    },
    n: {
      nat: "N'oublie pas de fermer la porte à clé.",
      lit: "N'oublie pas que tu la porte verrouilles [abschließt].",
    },
  },
  beschließen: {
    h: {
      nat: "Le conseil adopte une nouvelle loi.",
      lit: "Le conseil statue [beschließt] une nouvelle loi.",
    },
    p: {
      nat: "Nous avons décidé ensemble de voyager.",
      lit: "Nous avons ensemble décidé [beschlossen, sans ge-] de voyager.",
    },
    n: {
      nat: "Je me réjouis de ce que vous décidez.",
      lit: "Je me réjouis de ce que vous décidez [beschließt].",
    },
  },
  umsetzen: {
    h: {
      nat: "Il met le plan en œuvre.",
      lit: "Il transpose le plan en-action [um].",
    },
    p: {
      nat: "Ils ont concrétisé le projet.",
      lit: "Ils ont le projet mis-en-œuvre [um-ge-setzt].",
    },
    n: {
      nat: "L'essentiel est la façon dont on applique l'idée.",
      lit: "Important est comment on l'idée transpose [umsetzt].",
    },
  },
  durchsetzen: {
    h: {
      nat: "Il impose sa volonté.",
      lit: "Il pousse sa volonté de-bout-en-bout [durch].",
    },
    p: {
      nat: "Elle a fait appliquer la loi.",
      lit: "Elle a la loi imposée [durch-ge-setzt].",
    },
    n: {
      nat: "Il sait comment s'imposer.",
      lit: "Il sait comment on soi-même impose [durchsetzt].",
    },
  },
  begreifen: {
    h: {
      nat: "Il saisit vite la solution.",
      lit: "Il saisit-par-l'esprit [begreift] la solution vite.",
    },
    p: {
      nat: "J'ai compris l'enjeu global.",
      lit: "J'ai le lien-d'ensemble saisi [begriffen, sans ge-].",
    },
    n: {
      nat: "C'est difficile tant qu'on n'a pas saisi cela.",
      lit: "C'est dur jusqu'à ce qu'on cela saisisse [begreift].",
    },
  },
  angreifen: {
    h: {
      nat: "Le chien n'attaque pas.",
      lit: "Le chien n'agrippe pas à-l'assaut [an].",
    },
    p: {
      nat: "Les joueurs ont attaqué aussitôt.",
      lit: "Les joueurs ont aussitôt à-l'assaut-agrippé [an-ge-griffen].",
    },
    n: {
      nat: "J'espère qu'on ne nous attaquera pas.",
      lit: "J'espère pas qu'on nous attaque [angreift].",
    },
  },
  anpassen: {
    h: {
      nat: "Il ajuste la taille.",
      lit: "Il ajuste la taille sur-mesure [an].",
    },
    p: {
      nat: "Elle s'est adaptée au climat.",
      lit: "Elle s'est au climat ajustée [an-ge-passt].",
    },
    n: {
      nat: "L'important est de savoir s'adapter.",
      lit: "Important est qu'on soi-même ajuste [anpasst].",
    },
  },
  aufpassen: {
    h: {
      nat: "Il surveille les enfants.",
      lit: "Il veille sur les enfants en-éveil [auf].",
    },
    p: {
      nat: "As-tu bien fait attention ?",
      lit: "As-tu bien en-éveil-veillé [auf-ge-passt] ?",
    },
    n: {
      nat: "Je te demande de bien faire attention.",
      lit: "Je te prie que tu bien veilles [aufpasst].",
    },
  },
  abwarten: {
    h: {
      nat: "Il attend de voir le résultat.",
      lit: "Il attend le résultat jusqu'au-bout [ab].",
    },
    p: {
      nat: "Ils ont attendu la fin.",
      lit: "Ils ont la fin jusqu'au-bout-attendue [ab-ge-wartet].",
    },
    n: {
      nat: "Nous verrons bien si nous patientons.",
      lit: "Nous voyons si nous patientons [abwarten].",
    },
  },
  erwarten: {
    h: {
      nat: "Elle attend un colis.",
      lit: "Elle escompte [erwartet] un colis.",
    },
    p: {
      nat: "Il s'attendait à plus d'invités.",
      lit: "Il a plus d'invités attendu [erwartet, sans ge-].",
    },
    n: {
      nat: "Je sais ce que tu attends de moi.",
      lit: "Je sais ce que tu de moi attends [erwartest].",
    },
  },
  mitwissen: {
    h: {
      nat: "Il est dans la confidence du plan.",
      lit: "Il sait du plan conjointement [mit].",
    },
    p: {
      nat: "Elle était au courant.",
      lit: "Elle a de-cela conjointement-su [mit-ge-wusst].",
    },
    n: {
      nat: "Je sais qu'il est au courant.",
      lit: "Je sais qu'il de-cela conjointement-sait [mitweiß].",
    },
  },
  kennenlernen: {
    h: {
      nat: "Il fait sa connaissance.",
      lit: "Il apprend elle à-connaître [kennen].",
    },
    p: {
      nat: "Nous nous sommes rencontrés en vacances.",
      lit: "Nous nous sommes en vacances connaître-appris [kennen-ge-lernt].",
    },
    n: {
      nat: "Ravi de faire ta connaissance.",
      lit: "Beau que je toi connaître-apprenne [kennenlerne].",
    },
  },
  erlernen: {
    h: {
      nat: "Elle apprend le métier de menuisier.",
      lit: "Elle acquiert-à-fond [erlernt] le métier de menuisier.",
    },
    p: {
      nat: "Il a maîtrisé l'artisanat.",
      lit: "Il a le métier acquis [erlernt, sans ge-].",
    },
    n: {
      nat: "C'est précieux qu'il apprenne une langue à fond.",
      lit: "Bien qu'il une langue maîtrise [erlernt].",
    },
  },
  verbrauchen: {
    h: {
      nat: "La voiture consomme peu d'électricité.",
      lit: "La voiture épuise-à-l'usage [verbraucht] peu de courant.",
    },
    p: {
      nat: "Nous avons épuisé toutes les réserves.",
      lit: "Nous avons toutes les réserves consommé [verbraucht, sans ge-].",
    },
    n: {
      nat: "Il vérifie quelle quantité d'eau il consomme.",
      lit: "Il regarde combien d'eau il consomme [verbraucht].",
    },
  },
  anzeigen: {
    h: {
      nat: "L'écran affiche l'erreur.",
      lit: "L'afficheur montre l'erreur en-signal [an].",
    },
    p: {
      nat: "Il a déclaré le vol à la police.",
      lit: "Il a le vol signalé [an-ge-zeigt].",
    },
    n: {
      nat: "L'important est ce qu'indique l'écran.",
      lit: "Important est ce que l'écran affiche [anzeigt].",
    },
  },
  mitspielen: {
    h: {
      nat: "Il joue au sein de l'équipe.",
      lit: "Il joue dans l'équipe avec [mit].",
    },
    p: {
      nat: "Elle a participé au match hier.",
      lit: "Elle a hier avec-joué [mit-ge-spielt].",
    },
    n: {
      nat: "Demande-lui s'il veut jouer avec nous.",
      lit: "Demande-lui s'il avec-jouer [mitspielen] souhaite.",
    },
  },
  aufessen: {
    h: {
      nat: "Il finit toute son assiette.",
      lit: "Il mange l'assiette entièrement [auf].",
    },
    p: {
      nat: "Elle a terminé toute la soupe.",
      lit: "Elle a la soupe entièrement-mangée [auf-ge-gessen].",
    },
    n: {
      nat: "C'est bien que tu finisses tout.",
      lit: "Bien que tu tout finisses-de-manger [aufisst].",
    },
  },
  austrinken: {
    h: {
      nat: "Il vide son verre.",
      lit: "Il boit son verre jusqu'au-fond [aus].",
    },
    p: {
      nat: "Elle a bu tout son jus.",
      lit: "Elle a le jus jusqu'au-fond-bu [aus-ge-trunken].",
    },
    n: {
      nat: "Attends que je finisse mon café.",
      lit: "Attends jusqu'à ce que je le café vide [austrinke].",
    },
  },
  einschlafen: {
    h: {
      nat: "Il s'endort à 22 h.",
      lit: "Il dort à 22 h dedans [ein].",
    },
    p: {
      nat: "L'enfant s'est endormi aussitôt.",
      lit: "L'enfant est aussitôt dedans-endormi [ein-ge-schlafen].",
    },
    n: {
      nat: "Je suis soulagé quand le bébé s'endort.",
      lit: "Je me réjouis quand le bébé dedans-dort [einschläft].",
    },
  },
  ausschlafen: {
    h: {
      nat: "La fin de semaine, il fait la grasse matinée.",
      lit: "La fin de semaine dort-il jusqu'au-bout [aus].",
    },
    p: {
      nat: "J'ai fait une grasse matinée aujourd'hui.",
      lit: "J'ai aujourd'hui pleinement-dormi [aus-ge-schlafen].",
    },
    n: {
      nat: "C'est agréable de faire la grasse matinée le dimanche.",
      lit: "Beau quand on le dimanche pleinement-dort [ausschläft].",
    },
  },
  überweisen: {
    h: {
      nat: "Il vire le loyer aujourd'hui.",
      lit: "Il transfère-par-virement [überweist] le loyer aujourd'hui.",
    },
    p: {
      nat: "J'ai effectué le virement.",
      lit: "J'ai l'argent viré [überwiesen, sans ge-].",
    },
    n: {
      nat: "Préviens-moi quand tu vires la somme.",
      lit: "Dis-moi quand tu l'argent vires [überweist].",
    },
  },
  beweisen: {
    h: {
      nat: "L'étude démontre la théorie.",
      lit: "L'étude prouve [beweist] la théorie.",
    },
    p: {
      nat: "Il a prouvé sa théorie.",
      lit: "Il a sa théorie prouvé [bewiesen, sans ge-].",
    },
    n: {
      nat: "C'est une bonne chose qu'il le démontre.",
      lit: "C'est bien qu'il cela prouve [beweist].",
    },
  },
  hinweisen: {
    h: {
      nat: "Il attire l'attention sur le risque.",
      lit: "Il pointe sur le risque là-bas [hin].",
    },
    p: {
      nat: "Elle a signalé le problème.",
      lit: "Elle a sur le problème là-bas-pointé [hin-ge-wiesen].",
    },
    n: {
      nat: "Il est crucial qu'il le signale.",
      lit: "Important est qu'il là-dessus pointe [hinweist].",
    },
  },
  mitteilen: {
    h: {
      nat: "Il nous communique la décision.",
      lit: "Il partage à-nous la décision avec [mit].",
    },
    p: {
      nat: "Elle m'a communiqué la date du rendez-vous.",
      lit: "Elle a à-moi le rendez-vous avec-partagé [mit-ge-teilt].",
    },
    n: {
      nat: "Merci de m'en informer.",
      lit: "Merci que tu à-moi cela communiques [mitteilst].",
    },
  },
  verteilen: {
    h: {
      nat: "Il distribue les feuilles en classe.",
      lit: "Il répartit [verteilt] les feuillets dans la classe.",
    },
    p: {
      nat: "Nous avons distribué les cadeaux.",
      lit: "Nous avons les cadeaux réparti [verteilt, sans ge-].",
    },
    n: {
      nat: "Il aide lorsqu'on distribue les prospectus.",
      lit: "Il aide quand on les tracts répartit [verteilt].",
    },
  },
  ablaufen: {
    h: {
      nat: "Le contrat arrive à échéance à la fin du mois.",
      lit: "Le contrat court fin du mois à-terme [ab].",
    },
    p: {
      nat: "Mon visa a expiré hier.",
      lit: "Mon visa est hier à-terme-couru [ab-ge-laufen].",
    },
    n: {
      nat: "Il me le rappelle avant que le délai n'expire.",
      lit: "Il me rappelle avant que le délai n'expire [abläuft].",
    },
  },
  verlaufen: {
    h: {
      nat: "La réunion se déroule très bien.",
      lit: "La rencontre s'écoule [verläuft] très positivement.",
    },
    p: {
      nat: "Nous nous sommes perdus en ville.",
      lit: "Nous nous sommes en ville égarés [verlaufen, sans ge-].",
    },
    n: {
      nat: "J'espère que tout se passera bien.",
      lit: "J'espère que tout bien se déroule [verläuft].",
    },
  },
  einschalten: {
    h: {
      nat: "Il allume l'ordinateur.",
      lit: "Il commute l'ordinateur en-circuit [ein].",
    },
    p: {
      nat: "J'ai allumé la lampe.",
      lit: "J'ai la lampe en-circuit-mise [ein-ge-schaltet].",
    },
    n: {
      nat: "Il fait sombre, c'est pourquoi il allume la lumière.",
      lit: "Il fait sombre, pourquoi il la lumière allume [einschaltet].",
    },
  },
  ausschalten: {
    h: {
      nat: "Il éteint son téléphone avant le vol.",
      lit: "Il commute le mobile avant le vol hors-circuit [aus].",
    },
    p: {
      nat: "As-tu éteint le téléviseur ?",
      lit: "As-tu le téléviseur hors-circuit-mis [aus-ge-schaltet] ?",
    },
    n: {
      nat: "N'oublie pas d'éteindre l'appareil.",
      lit: "N'oublie pas l'appareil hors-circuit-à-mettre [aus-zu-schalten].",
    },
  },
  anschauen: {
    h: {
      nat: "Il regarde la photo.",
      lit: "Il regarde pour-soi la photo au-contact [an].",
    },
    p: {
      nat: "Nous avons regardé le film.",
      lit: "Nous avons pour-nous le film au-contact-regardé [an-ge-schaut].",
    },
    n: {
      nat: "Regarde comment il observe le tableau.",
      lit: "Vois un peu comment il pour-soi l'image observe [anschaut].",
    },
  },
  vorbeischauen: {
    h: {
      nat: "Il passe nous voir cet après-midi.",
      lit: "Il regarde cet après-midi chez nous en-passant [vorbei].",
    },
    p: {
      nat: "Lukas est passé faire un saut.",
      lit: "Lukas a brièvement en-passant-regardé [vorbei-ge-schaut].",
    },
    n: {
      nat: "Je serai ravi si tu passes bientôt.",
      lit: "Je me réjouis si tu bientôt passes-voir [vorbeischaust].",
    },
  },
  anfordern: {
    h: {
      nat: "L'entreprise réclame les rapports.",
      lit: "La firme exige les rapports vers-elle [an].",
    },
    p: {
      nat: "J'ai demandé officiellement le formulaire.",
      lit: "J'ai le formulaire réclamé [an-ge-fordert].",
    },
    n: {
      nat: "C'est bien que tu demandes les pièces justificatives.",
      lit: "Bien que tu les documents réclames [anforderst].",
    },
  },
  erfordern: {
    h: {
      nat: "Ce travail exige une grande concentration.",
      lit: "Ce travail requiert [erfordert] beaucoup de concentration.",
    },
    p: {
      nat: "Le projet a demandé beaucoup de courage.",
      lit: "Le projet a beaucoup de courage requis [erfordert, sans ge-].",
    },
    n: {
      nat: "Je sais que cette tâche demande du temps.",
      lit: "Je sais que cette tâche du temps requiert [erfordert].",
    },
  },
  einrichten: {
    h: {
      nat: "Il aménage son nouvel appartement.",
      lit: "Il dispose son nouvel appartement dedans [ein].",
    },
    p: {
      nat: "Nous avons configuré le compte.",
      lit: "Nous avons le compte configuré [ein-ge-richtet].",
    },
    n: {
      nat: "Il m'aide pendant que je configure le Wi-Fi.",
      lit: "Il m'aide pendant que je le Wi-Fi configure [einrichte].",
    },
  },
  berichten: {
    h: {
      nat: "Le journal couvre l'élection.",
      lit: "Le journal rapporte [berichtet] sur l'élection.",
    },
    p: {
      nat: "Il a raconté ses vacances.",
      lit: "Il a des vacances relaté [berichtet, sans ge-].",
    },
    n: {
      nat: "J'écoute pendant qu'il présente son rapport.",
      lit: "J'écoute pendant qu'il là-dessus rapporte [berichtet].",
    },
  },
  abhängen: {
    h: {
      nat: "Cela dépend de la météo.",
      lit: "Cela pend de la météo en-dépendance [ab].",
    },
    p: {
      nat: "Nous avons relaxé tranquillement en fin de semaine.",
      lit: "Nous avons la fin de semaine décompressé [ab-ge-hangen].",
    },
    n: {
      nat: "Nous trancherons dès que cela en dépendra.",
      lit: "Nous décidons dès que cela de-là dépend [abhängt].",
    },
  },
  anhängen: {
    h: {
      nat: "Il joint le fichier au courriel.",
      lit: "Il accroche le fichier au courriel au-contact [an].",
    },
    p: {
      nat: "J'ai joint le document.",
      lit: "J'ai le document accroché [an-ge-hängt].",
    },
    n: {
      nat: "Vérifie bien si tu joins le fichier.",
      lit: "Vérifie si tu le fichier accroches [anhängst].",
    },
  },
  ausdrücken: {
    h: {
      nat: "Il exprime clairement son avis.",
      lit: "Il presse son opinion clairement vers-l'extérieur [aus].",
    },
    p: {
      nat: "Elle s'est très bien exprimée.",
      lit: "Elle s'est bien exprimée [aus-ge-drückt].",
    },
    n: {
      nat: "La manière de s'exprimer est essentielle.",
      lit: "Important est comment on soi-même exprime [ausdrückt].",
    },
  },
  ausdrucken: {
    h: {
      nat: "Il imprime le contrat.",
      lit: "Il imprime le contrat sur-papier [aus].",
    },
    p: {
      nat: "J'ai imprimé les billets.",
      lit: "J'ai les billets sur-papier-imprimés [aus-ge-druckt].",
    },
    n: {
      nat: "Attends qu'il imprime les pages.",
      lit: "Attends jusqu'à ce qu'il les pages imprime [ausdruckt].",
    },
  },
  besitzen: {
    h: {
      nat: "Il possède une belle maison au bord du lac.",
      lit: "Il détient [besitzt] une belle maison au lac.",
    },
    p: {
      nat: "Elle a possédé beaucoup de terres.",
      lit: "Elle a beaucoup de terrain détenu [besessen, sans ge-].",
    },
    n: {
      nat: "Je sais qu'il possède une voiture.",
      lit: "Je sais qu'il une voiture détient [besitzt].",
    },
  },
};
