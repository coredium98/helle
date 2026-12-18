export interface FrenchClauseTriple {
  h: { nat: string; lit: string };
  p: { nat: string; lit: string };
  n: { nat: string; lit: string };
}

export const CLAUSE_FR_PART_1: Record<string, FrenchClauseTriple> = {
  ankommen: {
    h: {
      nat: "Le train arrive à Berlin à 8 h.",
      lit: "Le train vient à 8 h dans Berlin au-contact [an].",
    },
    p: {
      nat: "Le train est arrivé à l'heure à Berlin.",
      lit: "Le train est ponctuellement à Berlin au-contact-venu [an-ge-kommen].",
    },
    n: {
      nat: "Je sais que le train arrive à 8 h.",
      lit: "Je sais que le train à 8 h au-contact-vient [ankommt].",
    },
  },
  abkommen: {
    h: {
      nat: "La voiture sort de la route.",
      lit: "La voiture vient hors de la route à-l'écart [ab].",
    },
    p: {
      nat: "Le véhicule a dévié du chemin.",
      lit: "Le véhicule est du chemin à-l'écart-venu [ab-ge-kommen].",
    },
    n: {
      nat: "C'est dangereux quand on s'écarte du chemin.",
      lit: "C'est dangereux quand on du chemin à-l'écart-vient [abkommt].",
    },
  },
  mitkommen: {
    h: {
      nat: "Lukas nous accompagne au cinéma ce soir.",
      lit: "Lukas vient ce soir au cinéma avec [mit].",
    },
    p: {
      nat: "Lukas est volontiers venu avec nous hier.",
      lit: "Lukas est hier volontiers avec-venu [mit-ge-kommen].",
    },
    n: {
      nat: "Demande-lui s'il vient avec nous au cinéma.",
      lit: "Demande-lui s'il au cinéma avec-vient [mitkommt].",
    },
  },
  zurückkommen: {
    h: {
      nat: "Quand reviens-tu de vacances ?",
      lit: "Quand viens-tu hors des vacances en-retour [zurück] ?",
    },
    p: {
      nat: "Il est rentré tard hier soir.",
      lit: "Il est hier tard soir en-retour-venu [zurück-ge-kommen].",
    },
    n: {
      nat: "Je me réjouis que tu reviennes bientôt.",
      lit: "Je me réjouis quand tu bientôt en-retour-viens [zurückkommst].",
    },
  },
  auskommen: {
    h: {
      nat: "Il s'en sort bien avec son budget.",
      lit: "Il vient avec son budget bien jusqu'au-bout [aus].",
    },
    p: {
      nat: "Ils se sont toujours bien entendus.",
      lit: "Ils sont toujours bien l'un-avec-l'autre dehors-venus [aus-ge-kommen].",
    },
    n: {
      nat: "Il est important que l'on s'entende bien.",
      lit: "Il est important qu'on bien ensemble dehors-vienne [auskommt].",
    },
  },
  bekommen: {
    h: {
      nat: "Il reçoit demain une lettre importante.",
      lit: "Il reçoit [cible directe be-] demain une lettre importante.",
    },
    p: {
      nat: "J'ai reçu une excellente nouvelle.",
      lit: "J'ai une superbe nouvelle reçu [bekommen, sans ge-].",
    },
    n: {
      nat: "Il est content parce qu'il reçoit un cadeau.",
      lit: "Il se réjouit parce qu'il un cadeau reçoit [bekommt].",
    },
  },
  vorkommen: {
    h: {
      nat: "Cela me semble très familier.",
      lit: "Cela vient à-moi très connu devant [vor].",
    },
    p: {
      nat: "Une telle chose ne s'est encore jamais produite.",
      lit: "Pareille chose n'est encore jamais devant-venue [vor-ge-kommen].",
    },
    n: {
      nat: "Il se peut que des erreurs surviennent.",
      lit: "Il peut être que des erreurs devant-viennent [vorkommen].",
    },
  },
  abfahren: {
    h: {
      nat: "L'ICE part à l'heure à 9 h 15.",
      lit: "L'ICE roule ponctuellement à 09:15 au-départ [ab].",
    },
    p: {
      nat: "Le bus est parti il y a cinq minutes.",
      lit: "Le bus est il y a cinq minutes au-départ-roulé [ab-ge-fahren].",
    },
    n: {
      nat: "Dépêche-toi avant que le train ne parte !",
      lit: "Hâte-toi avant que le train au-départ-roule [abfährt] !",
    },
  },
  losfahren: {
    h: {
      nat: "Nous démarrons tout de suite en voiture.",
      lit: "Nous roulons maintenant aussitôt avec l'auto en-élan [los].",
    },
    p: {
      nat: "Ils ont pris la route tôt ce matin.",
      lit: "Ils sont déjà tôt au matin en-élan-roulés [los-ge-fahren].",
    },
    n: {
      nat: "Appelle-moi quand tu démarres.",
      lit: "Appelle-moi quand tu en-élan-roules [losfährst].",
    },
  },
  erfahren: {
    h: {
      nat: "J'apprends aujourd'hui le résultat de l'examen.",
      lit: "Je découvre [er-] aujourd'hui le résultat de l'examen.",
    },
    p: {
      nat: "Il n'a appris la vérité qu'hier.",
      lit: "Il a seulement hier la vérité appris [erfahren, sans ge-].",
    },
    n: {
      nat: "Dès que j'en apprends davantage, je fais signe.",
      lit: "Dès que je plus apprends [erfahre], donne-je avis.",
    },
  },
  zurückfahren: {
    h: {
      nat: "Dimanche, nous rentrons à Munich en voiture.",
      lit: "Dimanche roulons-nous vers Munich en-retour [zurück].",
    },
    p: {
      nat: "Nous sommes rentrés tard dans la nuit.",
      lit: "Nous sommes tard la nuit en-retour-roulés [zurück-ge-fahren].",
    },
    n: {
      nat: "C'était épuisant quand nous sommes rentrés.",
      lit: "C'était fatigant lorsque nous en-retour-roulions [zurückfuhren].",
    },
  },
  mitfahren: {
    h: {
      nat: "Il fait la route avec nous.",
      lit: "Il roule avec nous ensemble [mit].",
    },
    p: {
      nat: "Elle a voyagé avec nous.",
      lit: "Elle est avec-roulée [mit-ge-fahren].",
    },
    n: {
      nat: "Demande si tu peux monter avec nous.",
      lit: "Demande si tu avec-rouler [mitfahren] peux.",
    },
  },
  ansehen: {
    h: {
      nat: "Lukas regarde le nouveau film.",
      lit: "Lukas voit pour-soi le nouveau film au-contact [an].",
    },
    p: {
      nat: "As-tu regardé le tableau de plus près ?",
      lit: "As-tu pour-toi l'image de plus près au-contact-vue [an-ge-sehen] ?",
    },
    n: {
      nat: "Cela vaut la peine de visiter ce musée.",
      lit: "Cela vaut quand on pour-soi ce musée au-contact-voit [ansieht].",
    },
  },
  aussehen: {
    h: {
      nat: "Le nouveau projet s'annonce très bien.",
      lit: "Le nouveau projet voit très bien vers-l'extérieur [aus].",
    },
    p: {
      nat: "Il avait l'air assez fatigué hier.",
      lit: "Il a hier assez fatigué dehors-vu [aus-ge-sehen].",
    },
    n: {
      nat: "On dirait qu'il va bientôt pleuvoir.",
      lit: "Cela voit ainsi dehors [aus], comme s'il bientôt pleut.",
    },
  },
  übersehen: {
    h: {
      nat: "Je laisse souvent passer de petites erreurs.",
      lit: "Je vois-par-dessus [übersehe] souvent de petites erreurs.",
    },
    p: {
      nat: "Je n'ai pas vu le panneau stop.",
      lit: "J'ai le panneau-stop vu-par-dessus [übersehen, sans ge-].",
    },
    n: {
      nat: "C'est dangereux quand on rate des signaux.",
      lit: "C'est dangereux quand on des signaux voit-par-dessus [übersieht].",
    },
  },
  anmachen: {
    h: {
      nat: "Il allume la lumière au bureau.",
      lit: "Il fait la lumière dans le bureau en-marche [an].",
    },
    p: {
      nat: "Qui a allumé le chauffage ?",
      lit: "Qui a le chauffage en-marche-fait [an-ge-macht] ?",
    },
    n: {
      nat: "Il fait sombre, si bien qu'il allume la lampe.",
      lit: "Il fait sombre, de sorte qu'il la lampe en-marche-fait [anmacht].",
    },
  },
  ausmachen: {
    h: {
      nat: "Avant de dormir, il éteint le téléviseur.",
      lit: "Avant le dormir fait-il le téléviseur éteint [aus].",
    },
    p: {
      nat: "As-tu éteint la cuisinière ?",
      lit: "As-tu la cuisinière éteinte-faite [aus-ge-macht] ?",
    },
    n: {
      nat: "N'oublie pas d'éteindre la lumière.",
      lit: "N'oublie pas la lumière éteinte-à-faire [aus-zu-machen].",
    },
  },
  aufmachen: {
    h: {
      nat: "Lukas ouvre la fenêtre dans la chambre.",
      lit: "Lukas fait la fenêtre dans la pièce ouverte [auf].",
    },
    p: {
      nat: "Il a ouvert la porte à l'invité.",
      lit: "Il a la porte pour l'invité ouverte-faite [auf-ge-macht].",
    },
    n: {
      nat: "Il fait chaud, c'est pourquoi il ouvre la fenêtre.",
      lit: "Il fait chaud, pourquoi il la fenêtre ouverte-fait [aufmacht].",
    },
  },
  zumachen: {
    h: {
      nat: "Il y a un fort courant d'air, il ferme la porte.",
      lit: "Ça tire fort, il fait la porte fermée [zu].",
    },
    p: {
      nat: "Les magasins ont fermé à 20 h.",
      lit: "Les magasins ont à 20 h fermé-fait [zu-ge-macht].",
    },
    n: {
      nat: "Je te prie de fermer la porte.",
      lit: "Je te prie que tu la porte fermée-fasses [zumachst].",
    },
  },
  vorstellen: {
    h: {
      nat: "Il présente la stratégie à l'équipe.",
      lit: "Il place à l'équipe la stratégie devant [vor].",
    },
    p: {
      nat: "Elle s'était imaginé cela autrement.",
      lit: "Elle a pour-soi cela autrement devant-placé [vor-ge-stellt].",
    },
    n: {
      nat: "Puis-je te demander de te présenter ?",
      lit: "Puis-je prier que tu toi devant-places [vorstellst] ?",
    },
  },
  einstellen: {
    h: {
      nat: "L'entreprise embauche trois développeurs.",
      lit: "La firme place trois développeurs dedans [ein].",
    },
    p: {
      nat: "Nous avons cessé les travaux.",
      lit: "Nous avons le travail dedans-rangé [ein-ge-stellt].",
    },
    n: {
      nat: "C'est super qu'elle recrute de nouvelles personnes.",
      lit: "C'est super qu'elle de nouveaux gens dedans-place [einstellt].",
    },
  },
  bestellen: {
    h: {
      nat: "Nous commandons une pizza pour l'équipe.",
      lit: "Nous commandons [be-] pizza pour l'équipe.",
    },
    p: {
      nat: "As-tu déjà commandé les livres ?",
      lit: "As-tu les livres déjà commandé [bestellt, sans ge-] ?",
    },
    n: {
      nat: "Je me demande ce qu'il commande.",
      lit: "Je me demande ce qu'il commande [bestellt].",
    },
  },
  ausgehen: {
    h: {
      nat: "Nous sortons avec des amis ce soir.",
      lit: "Nous allons ce soir avec des amis dehors [aus].",
    },
    p: {
      nat: "Soudain, la lumière s'est éteinte.",
      lit: "Soudain est la lumière dehors-allée [aus-ge-gangen].",
    },
    n: {
      nat: "Le vendredi est le jour où nous sortons.",
      lit: "Vendredi est le jour auquel nous dehors-allons [ausgehen].",
    },
  },
  vergehen: {
    h: {
      nat: "Le temps file à toute vitesse en vacances.",
      lit: "Le temps s'écoule [vergeht] en vacances comme en vol.",
    },
    p: {
      nat: "Un an s'est écoulé depuis la rencontre.",
      lit: "Depuis la rencontre est un an écoulé [vergangen, sans ge-].",
    },
    n: {
      nat: "Nous ne remarquons pas à quelle vitesse les heures passent.",
      lit: "Nous remarquons pas combien vite les heures s'écoulent [vergehen].",
    },
  },
  angehen: {
    h: {
      nat: "Cela ne te regarde absolument pas !",
      lit: "Cela va toi absolument rien au-contact [an] !",
    },
    p: {
      nat: "Le lampadaire s'est enfin allumé.",
      lit: "L'éclairage de rue est enfin en-marche-allé [an-ge-gangen].",
    },
    n: {
      nat: "C'est un sujet qui concerne tout le monde.",
      lit: "C'est quelque chose qui tous touche [angeht].",
    },
  },
  anziehen: {
    h: {
      nat: "Elle met un manteau.",
      lit: "Elle tire sur-soi un manteau au-contact [an].",
    },
    p: {
      nat: "Il a enfilé une chemise rouge.",
      lit: "Il a une chemise rouge sur-soi-tirée [an-ge-zogen].",
    },
    n: {
      nat: "Il fait froid, c'est pourquoi elle met sa veste.",
      lit: "Il fait froid, pourquoi elle la veste sur-soi-tire [anzieht].",
    },
  },
  umziehen: {
    h: {
      nat: "La famille Müller déménage à Berlin.",
      lit: "Famille Müller migre vers Berlin en-changement [um].",
    },
    p: {
      nat: "Ils ont emménagé dans un nouvel appartement.",
      lit: "Ils sont dans un nouvel appartement déménagés [um-ge-zogen].",
    },
    n: {
      nat: "Je l'aiderai quand il déménagera.",
      lit: "Je l'aide quand il déménage [umzieht].",
    },
  },
  erziehen: {
    h: {
      nat: "Les parents élèvent leurs enfants avec amour.",
      lit: "Les parents éduquent [erziehen] leurs enfants avec amour.",
    },
    p: {
      nat: "Elle a élevé trois enfants toute seule.",
      lit: "Elle a trois enfants seule élevé [erzogen, sans ge-].",
    },
    n: {
      nat: "Il est important de bien éduquer les enfants.",
      lit: "Il est important les enfants bien d'éduquer [zu erziehen].",
    },
  },
  aufstehen: {
    h: {
      nat: "Je me lève tous les matins à 6 h.",
      lit: "Je me tiens chaque matin à 6 h debout-vers-le-haut [auf].",
    },
    p: {
      nat: "Ce matin, il s'est levé tôt.",
      lit: "Ce matin est-il tôt debout-levé [auf-ge-standen].",
    },
    n: {
      nat: "C'est difficile quand on se lève tôt.",
      lit: "C'est dur quand on tôt debout-se-lève [aufsteht].",
    },
  },
  verstehen: {
    h: {
      nat: "Je comprends cette règle de grammaire maintenant.",
      lit: "Je saisis [verstehe] cette règle-de-grammaire maintenant.",
    },
    p: {
      nat: "As-tu compris l'exposé ?",
      lit: "As-tu la conférence compris [verstanden, sans ge-] ?",
    },
    n: {
      nat: "Il explique jusqu'à ce que tout le monde comprenne.",
      lit: "Il explique jusqu'à ce que tous le comprennent [verstehen].",
    },
  },
  entstehen: {
    h: {
      nat: "Un immeuble moderne voit le jour ici.",
      lit: "Ici émerge [entsteht] un bâtiment-neuf moderne.",
    },
    p: {
      nat: "Un projet est né de cette idée.",
      lit: "Hors de l'idée est un projet émergé [entstanden, sans ge-].",
    },
    n: {
      nat: "On ne sait pas comment la rumeur est née.",
      lit: "On sait pas comment la rumeur émergea [entstand].",
    },
  },
  annehmen: {
    h: {
      nat: "J'accepte volontiers l'offre.",
      lit: "Je prends l'offre volontiers au-contact [an].",
    },
    p: {
      nat: "Il a accepté le poste à Berlin.",
      lit: "Il a le poste à Berlin au-contact-pris [an-ge-nommen].",
    },
    n: {
      nat: "Nous sommes d'accord si nous supposons cela.",
      lit: "Nous approuvons si nous cela au-contact-prenons [annehmen].",
    },
  },
  abnehmen: {
    h: {
      nat: "Il perd du poids grâce au sport.",
      lit: "Il prend par le sport en poids en-retrait [ab].",
    },
    p: {
      nat: "Elle a perdu trois kilos.",
      lit: "Elle a trois kilos en-retrait-pris [ab-ge-nommen].",
    },
    n: {
      nat: "C'est bien quand on maigrit sainement.",
      lit: "C'est bien quand on sainement en-retrait-prend [abnimmt].",
    },
  },
  zunehmen: {
    h: {
      nat: "La population augmente régulièrement.",
      lit: "La population prend constamment en-ajout [zu].",
    },
    p: {
      nat: "En hiver, j'ai pris un peu de poids.",
      lit: "En hiver ai-je un peu en-ajout-pris [zu-ge-nommen].",
    },
    n: {
      nat: "On voit que l'intérêt grandit.",
      lit: "On voit que l'intérêt en-ajout-prend [zunimmt].",
    },
  },
  abgeben: {
    h: {
      nat: "Il remet son devoir.",
      lit: "Il donne le devoir en-remise [ab].",
    },
    p: {
      nat: "As-tu déposé le formulaire ?",
      lit: "As-tu le formulaire en-remise-donné [ab-ge-geben] ?",
    },
    n: {
      nat: "N'oublie pas de rendre la clé.",
      lit: "N'oublie pas que tu la clé en-remise-donnes [abgibst].",
    },
  },
  ausgeben: {
    h: {
      nat: "Il dépense beaucoup d'argent en livres.",
      lit: "Il donne beaucoup d'argent pour des livres dehors [aus].",
    },
    p: {
      nat: "Nous avons dépensé trop d'argent.",
      lit: "Nous avons trop d'argent dehors-donné [aus-ge-geben].",
    },
    n: {
      nat: "Il surveille combien il dépense par mois.",
      lit: "Il regarde combien il dans le mois dehors-donne [ausgibt].",
    },
  },
  ergeben: {
    h: {
      nat: "L'étude dégage un portrait clair.",
      lit: "L'étude produit [ergibt] une image claire.",
    },
    p: {
      nat: "La recherche n'a donné aucun indice.",
      lit: "La recherche n'a aucun indice produit [ergeben, sans ge-].",
    },
    n: {
      nat: "Nous attendons de voir ce que révèle l'analyse.",
      lit: "Nous attendons ce que l'analyse produit [ergibt].",
    },
  },
  anhalten: {
    h: {
      nat: "Le bus s'arrête au feu rouge.",
      lit: "Le bus tient au feu sur-place [an].",
    },
    p: {
      nat: "La police a arrêté la voiture.",
      lit: "La police a la voiture sur-place-tenue [an-ge-halten].",
    },
    n: {
      nat: "Regarde si le bus s'arrête là-bas.",
      lit: "Regarde un peu si le bus là-bas sur-place-tient [anhält].",
    },
  },
  behalten: {
    h: {
      nat: "Tu peux garder le livre en cadeau.",
      lit: "Tu peux le livre comme cadeau conserver [behalten].",
    },
    p: {
      nat: "Il a gardé la monnaie.",
      lit: "Il a la monnaie-restante conservé [behalten, sans ge-].",
    },
    n: {
      nat: "Je suis ravi que tu retiennes l'idée.",
      lit: "Je suis content que tu l'idée conserves [behältst].",
    },
  },
  unterhalten: {
    h: {
      nat: "Nous discutons volontiers des langues.",
      lit: "Nous entretenons [unterhalten] nous sur les langues.",
    },
    p: {
      nat: "Ils ont eu une bonne conversation.",
      lit: "Ils ont eux-mêmes bien entretenu [unterhalten, sans ge-].",
    },
    n: {
      nat: "C'est agréable quand on discute bien ensemble.",
      lit: "C'est beau quand on soi bien entretient [unterhält].",
    },
  },
  verlassen: {
    h: {
      nat: "Il quitte le bureau à 17 h.",
      lit: "Il délaisse [verlässt] le bureau à 17 h.",
    },
    p: {
      nat: "Elle a quitté la ville.",
      lit: "Elle a la ville quitté [verlassen, sans ge-].",
    },
    n: {
      nat: "Tu peux compter entièrement sur moi.",
      lit: "Tu peux toi pleinement sur moi reposer [verlassen].",
    },
  },
  zulassen: {
    h: {
      nat: "La loi n'autorise aucune exception.",
      lit: "La loi ne laisse aucune exception ouverte [zu].",
    },
    p: {
      nat: "L'administration a immédiatement autorisé la demande.",
      lit: "L'autorité a la demande aussitôt admise [zu-ge-lassen].",
    },
    n: {
      nat: "Il espère que l'on acceptera la demande.",
      lit: "Il espère qu'on la demande admette [zulässt].",
    },
  },
  mitbringen: {
    h: {
      nat: "Il amène un ami avec lui.",
      lit: "Il apporte un ami avec [mit].",
    },
    p: {
      nat: "Elle a apporté de la pizza.",
      lit: "Elle a de la pizza avec-apportée [mit-ge-bracht].",
    },
    n: {
      nat: "C'est bien que tu apportes des boissons.",
      lit: "Bien que tu des boissons avec-apportes [mitbringst].",
    },
  },
  anbringen: {
    h: {
      nat: "Il fixe le tableau au mur.",
      lit: "Il apporte le tableau au-contact [an].",
    },
    p: {
      nat: "Nous avons installé la lampe.",
      lit: "Nous avons la lampe au-contact-posée [an-ge-bracht].",
    },
    n: {
      nat: "Il demande comment poser la plaque.",
      lit: "Il demande comment on le panneau au-contact-pose [anbringt].",
    },
  },
  beibringen: {
    h: {
      nat: "Elle lui apprend la guitare.",
      lit: "Elle apporte à-lui la guitare à-côté [bei].",
    },
    p: {
      nat: "Il m'a enseigné cela.",
      lit: "Il a à-moi cela transmis [bei-ge-bracht].",
    },
    n: {
      nat: "Je le remercie de m'apprendre cela.",
      lit: "Je le remercie qu'il à-moi cela transmette [beibringt].",
    },
  },
  verbringen: {
    h: {
      nat: "Elle passe du temps au parc.",
      lit: "Elle consacre [verbringt] du temps dans le parc.",
    },
    p: {
      nat: "Nous avons passé la journée là-bas.",
      lit: "Nous avons la journée là-bas passé [verbracht, sans ge-].",
    },
    n: {
      nat: "Il raconte comment il passe la fin de semaine.",
      lit: "Il raconte comment il la fin de semaine passe [verbringt].",
    },
  },
  ausarbeiten: {
    h: {
      nat: "L'équipe élabore le plan en détail.",
      lit: "L'équipe travaille le plan jusqu'au-bout [aus].",
    },
    p: {
      nat: "Ils ont rédigé le projet complet.",
      lit: "Ils ont le projet à-fond-travaillé [aus-ge-arbeitet].",
    },
    n: {
      nat: "L'important est que nous élaborions le concept.",
      lit: "Important est que nous le concept à-fond-travaillions [ausarbeiten].",
    },
  },
  verarbeiten: {
    h: {
      nat: "L'usine transforme le bois.",
      lit: "L'usine transforme [verarbeitet] le bois.",
    },
    p: {
      nat: "Il a bien digéré la nouvelle.",
      lit: "Il a la nouvelle bien assimilé [verarbeitet, sans ge-].",
    },
    n: {
      nat: "L'ordinateur doit traiter les données.",
      lit: "L'ordinateur doit les données traiter [verarbeiten].",
    },
  },
  mitarbeiten: {
    h: {
      nat: "Elle collabore au projet.",
      lit: "Elle travaille au projet avec [mit].",
    },
    p: {
      nat: "Il a collaboré ici.",
      lit: "Il a ici avec-travaillé [mit-ge-arbeitet].",
    },
    n: {
      nat: "Je suis ravi que tu collabores avec nous.",
      lit: "Je me réjouis que tu avec-travailles [mitarbeitest].",
    },
  },
  aufschreiben: {
    h: {
      nat: "Il note le numéro par écrit.",
      lit: "Il écrit le numéro dessus [auf].",
    },
    p: {
      nat: "J'ai noté la liste.",
      lit: "J'ai la liste dessus-écrite [auf-ge-schrieben].",
    },
    n: {
      nat: "Attends que je me note cela.",
      lit: "Attends jusqu'à ce que je pour-moi cela dessus-écrive [aufschreibe].",
    },
  },
  beschreiben: {
    h: {
      nat: "Elle décrit l'endroit avec précision.",
      lit: "Elle décrit [beschreibt] le lieu exactement.",
    },
    p: {
      nat: "Il a décrit la situation.",
      lit: "Il a la situation décrit [beschrieben, sans ge-].",
    },
    n: {
      nat: "Peux-tu expliquer comment c'est quand tu le décris ?",
      lit: "Peux-tu dire comment c'est quand tu le décris [beschreibst] ?",
    },
  },
  unterschreiben: {
    h: {
      nat: "Il signe le contrat.",
      lit: "Il signe-dessous [unterschreibt] le contrat.",
    },
    p: {
      nat: "Nous avons signé le document.",
      lit: "Nous avons le feuillet signé [unterschrieben, sans ge-].",
    },
    n: {
      nat: "Remets-moi le formulaire après l'avoir signé.",
      lit: "Donne-moi le formulaire après que tu le signes [unterschreibst].",
    },
  },
  besprechen: {
    h: {
      nat: "L'équipe examine les détails en réunion.",
      lit: "L'équipe discute [bespricht] les détails.",
    },
    p: {
      nat: "Nous avons discuté du problème.",
      lit: "Nous avons le problème discuté [besprochen, sans ge-].",
    },
    n: {
      nat: "Avant de trancher, nous devons en discuter.",
      lit: "Avant que nous décidions, devons-nous cela discuter [besprechen].",
    },
  },
  versprechen: {
    h: {
      nat: "Je te promets de t'aider.",
      lit: "Je promets [verspreche] à-toi d'aider.",
    },
    p: {
      nat: "Il m'avait promis le livre.",
      lit: "Il a à-moi le livre promis [versprochen, sans ge-].",
    },
    n: {
      nat: "J'espère que tu tiens ce que tu promets.",
      lit: "J'espère que tu tiens ce que tu promets [versprichst].",
    },
  },
  nachdenken: {
    h: {
      nat: "Il réfléchit à l'offre.",
      lit: "Il pense sur l'offre en-suivi [nach].",
    },
    p: {
      nat: "J'ai longuement réfléchi.",
      lit: "J'ai longtemps après-pensé [nach-ge-dacht].",
    },
    n: {
      nat: "Laisse-moi du temps pour réfléchir.",
      lit: "Donne-moi du temps afin que j'après-pense [nachdenke].",
    },
  },
  einkaufen: {
    h: {
      nat: "Elle fait l'épicerie le samedi.",
      lit: "Elle achète le samedi en-réserve [ein].",
    },
    p: {
      nat: "Nous avons acheté du pain.",
      lit: "Nous avons du pain en-réserve-acheté [ein-ge-kauft].",
    },
    n: {
      nat: "Il demande quand nous faisons l'épicerie.",
      lit: "Il demande quand nous en-réserve-achetons [einkaufen].",
    },
  },
  verkaufen: {
    h: {
      nat: "Il vend sa voiture.",
      lit: "Il cède-à-la-vente [verkauft] sa voiture.",
    },
    p: {
      nat: "Ils ont vendu la maison.",
      lit: "Ils ont la maison vendu [verkauft, sans ge-].",
    },
    n: {
      nat: "Je sais qu'il vend la voiture.",
      lit: "Je sais qu'il la voiture vend [verkauft].",
    },
  },
  besuchen: {
    h: {
      nat: "Il rend visite à ses parents.",
      lit: "Il visite [besucht] ses parents.",
    },
    p: {
      nat: "Nous avons visité Berlin.",
      lit: "Nous avons Berlin visité [besucht, sans ge-].",
    },
    n: {
      nat: "Je suis content quand tu viens nous voir.",
      lit: "Je me réjouis quand tu nous visites [besuchst].",
    },
  },
  versuchen: {
    h: {
      nat: "Elle essaie encore une fois.",
      lit: "Elle tente [versucht] cela encore une fois.",
    },
    p: {
      nat: "Il a tout essayé.",
      lit: "Il a tout tenté [versucht, sans ge-].",
    },
    n: {
      nat: "C'est bien que tu essaies.",
      lit: "Bien que tu cela tentes [versuchst].",
    },
  },
  aufhören: {
    h: {
      nat: "La pluie s'arrête enfin.",
      lit: "La pluie cesse enfin vers-le-haut [auf].",
    },
    p: {
      nat: "Il a arrêté de fumer.",
      lit: "Il a avec le fumer cessé [auf-ge-hört].",
    },
    n: {
      nat: "Fais-moi signe quand cela s'arrête.",
      lit: "Dis avis quand cela cesse [aufhört].",
    },
  },
};
