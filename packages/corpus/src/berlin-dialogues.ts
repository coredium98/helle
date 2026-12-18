import type { BerlinDialogue } from "./schemas";

export const BERLIN_DIALOGUES: BerlinDialogue[] = [
  {
    id: "dlg_berlin_spaeti_01",
    cefr: "A1",
    district: "Kreuzberg · Oranienstraße",
    title: { fr: "Au Späti du coin après 22 h", en: "At the Corner Späti After 10 PM" },
    cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
    lines: [
      {
        speaker: "Verkäufer",
        clearDe: "Hallo! Was darf es sein? Haben wir alles da.",
        streetDe: "Na! Was darf's sein? Ham wa alles da.",
        streetNote: {
          fr: "« Na! » = le « Salut / Pis ! » berlinois universel ; « Haben wir » s'écrase en « Ham wa » (comme nos réductions rapides à l'oral au Québec).",
          en: "'Na!' = universal Berlin 'Hey/Sup'; 'Haben wir' contracts to 'Ham wa' (like casual American 'we got').",
        },
        translation: {
          fr: "Bonjour ! Qu'est-ce que je peux vous servir ? On a tout ce qu'il faut.",
          en: "Hello! What can I get for you? We have everything here.",
        },
        streetTranslation: {
          fr: "Salut ! Qu'est-ce qui t'tente ? On a pas mal tout ici.",
          en: "Hey! Whatcha having? We got it all right here.",
        },
      },
      {
        speaker: "Du",
        clearDe: "Ich nehme eine Apfelschorle mit und zahle bitte mit Karte.",
        streetDe: "Ich nehm 'ne Apfelschorle mit und zahl mit Karte, bitte.",
        streetNote: {
          fr: "« eine » se réduit à « 'ne » (comme « 'ne bouteille » au Québec !) et le -e final de « nehme / zahle » tombe à l'oral.",
          en: "'eine' drops to ''ne' (like English ''em'), and first-person '-e' drops in natural speech.",
        },
        translation: {
          fr: "Je prends un jus de pomme pétillant pour emporter et je paie par carte, s'il vous plaît.",
          en: "I will take sparkling apple juice to go and pay by card, please.",
        },
        streetTranslation: {
          fr: "J'prends 'ne Apfelschorle pour apporter pis j'paie par carte, s'il te plaît.",
          en: "I'll grab an apple spritzer to go and put it on card, please.",
        },
        v2Token: "nehme",
        closingToken: "mit",
      },
      {
        speaker: "Verkäufer",
        clearDe: "Kartenzahlung geht erst ab fünf Euro, sonst mache ich heute eine Ausnahme.",
        streetDe: "Karte geht erst ab fünfe, aber heut mach ich mal 'ne Ausnahme.",
        translation: {
          fr: "Le paiement par carte commence à cinq euros, mais je fais une exception aujourd'hui.",
          en: "Card payments start at five euros, otherwise today I will make an exception.",
        },
        streetTranslation: {
          fr: "La carte c'est juste en haut de cinq, mais aujourd'hui j'te fais une exception.",
          en: "Card's five bucks minimum, but today I'll let it slide.",
        },
      },
    ],
  },
  {
    id: "dlg_berlin_baeckerei_01",
    cefr: "A1",
    district: "Schöneberg · Akazienstraße",
    title: { fr: "Boulangerie du dimanche matin", en: "Sunday Morning Bakery Run" },
    cornelsenTopicId: "corn_a1b1_genus_komposita",
    lines: [
      {
        speaker: "Bäckerin",
        clearDe: "Guten Morgen! Der nächste Kunde bitte.",
        streetDe: "Morgen! Wer kriegt noch was?",
        streetNote: {
          fr: "En boulangerie berlinoise, « Wer kriegt noch was? » (qui reçoit encore qqch ?) veut dire « À qui le tour ? ».",
          en: "In Berlin bakeries, 'Wer kriegt noch was?' ('Who gets something next?') means 'Who's next in line?'.",
        },
        translation: {
          fr: "Bon matin ! Au client suivant, s'il vous plaît.",
          en: "Good morning! Next customer, please.",
        },
        streetTranslation: {
          fr: "Bon matin ! À qui l'tour ?",
          en: "Morning! Who's next up?",
        },
      },
      {
        speaker: "Du",
        clearDe: "Ich hätte gern zwei frische Brötchen und trinke meinen Kaffee gleich hier aus.",
        streetDe: "Zwei Schrippen bitte, und den Kaffee trink ich gleich hier aus.",
        streetNote: {
          fr: "À Berlin, le petit pain (« das Brötchen ») s'appelle traditionnellement « die Schrippe ».",
          en: "In Berlin, a classic crusty bread roll ('das Brötchen') is locally called 'die Schrippe'.",
        },
        translation: {
          fr: "J'aimerais deux petits pains frais et je finis mon café tout de suite sur place.",
          en: "I would like two fresh rolls and I will finish my coffee right here.",
        },
        streetTranslation: {
          fr: "Deux petits pains s'il te plaît, pis mon café m'as le finir drette ici.",
          en: "Two rolls please, and I'll finish off the coffee right here.",
        },
        v2Token: "trinke",
        closingToken: "aus",
      },
      {
        speaker: "Bäckerin",
        clearDe: "Sehr gern. Setzen Sie sich einfach an das Fenster.",
        streetDe: "Gerne doch. Setzen Se sich ruhig ans Fenster.",
        translation: {
          fr: "Avec plaisir. Assoyez-vous simplement près de la fenêtre.",
          en: "Gladly. Just have a seat right by the window.",
        },
        streetTranslation: {
          fr: "Bien sûr. Installez-vous ben tranquille su'l bord d'la fenêtre.",
          en: "Sure thing. Go ahead and grab a spot by the window.",
        },
      },
    ],
  },
  {
    id: "dlg_berlin_buergeramt_01",
    cefr: "A2",
    district: "Neukölln · Karl-Marx-Straße",
    title: { fr: "L'Anmeldung au Bürgeramt", en: "Address Registration at the Bürgeramt" },
    cornelsenTopicId: "corn_a1b1_perfekt",
    lines: [
      {
        speaker: "Sachbearbeiterin",
        clearDe: "Guten Morgen. Haben Sie das Anmeldeformular schon vollständig ausgefüllt?",
        streetDe: "Morgen. Ham Se das Formular schon komplett ausgefüllt?",
        streetNote: {
          fr: "Même au comptoir municipal : « Haben Sie » glisse en « Ham Se ».",
          en: "Even at city hall counters, 'Haben Sie' naturally contracts to 'Ham Se'.",
        },
        translation: {
          fr: "Bonjour. Avez-vous déjà rempli le formulaire d'inscription au complet ?",
          en: "Good morning. Have you already filled out the registration form completely?",
        },
        streetTranslation: {
          fr: "Bonjour. Avez-vous déjà tout rempli le formulaire ?",
          en: "Morning. Did you fill out the whole form already?",
        },
        v2Token: "Haben",
        closingToken: "ausgefüllt",
      },
      {
        speaker: "Du",
        clearDe: "Ja, ich bin letzte Woche eingezogen und bringe die Wohnungsgeberbestätigung mit.",
        streetDe:
          "Ja, ich bin letzte Woche eingezogen und bring die Bestätigung vom Vermieter mit.",
        translation: {
          fr: "Oui, j'ai emménagé la semaine passée et j'apporte l'attestation du propriétaire.",
          en: "Yes, I moved in last week and brought the landlord confirmation along.",
        },
        streetTranslation: {
          fr: "Oui, j'ai emménagé la semaine passée pis j'ai le papier du proprio avec moi.",
          en: "Yep, moved in last week and brought the landlord's confirmation sheet with me.",
        },
        v2Token: "bin",
        closingToken: "eingezogen",
      },
      {
        speaker: "Sachbearbeiterin",
        clearDe: "Perfekt. Ich drucke Ihre Meldebescheinigung sofort aus.",
        streetDe: "Passt. Ich druck Ihre Meldebescheinigung gleich aus.",
        translation: {
          fr: "Parfait. J'imprime votre attestation d'adresse immédiatement.",
          en: "Perfect. I am printing out your proof-of-address certificate right away.",
        },
        streetTranslation: {
          fr: "Parfait, ça marche. Je vous imprime votre attestation tout de suite.",
          en: "Sounds good. I'll print out your registration certificate right now.",
        },
        v2Token: "drucke",
        closingToken: "aus",
      },
    ],
  },
  {
    id: "dlg_berlin_fahrrad_01",
    cefr: "A2",
    district: "Kreuzberg · Bergmannkiez",
    title: { fr: "Réparation de vélo dans la cour", en: "Courtyard Bike Shop Drop-Off" },
    cornelsenTopicId: "corn_a1b1_wechselpraep",
    lines: [
      {
        speaker: "Mechaniker",
        clearDe: "Stellen Sie das Fahrrad bitte dort neben den Eingang.",
        streetDe: "Stell'n Se das Rad mal da neben den Eingang.",
        translation: {
          fr: "Placez le vélo là-bas à côté de l'entrée (mouvement -> den).",
          en: "Please put the bike over there next to the entrance (movement -> den).",
        },
        streetTranslation: {
          fr: "Mettez donc le vélo juste là à côté de l'entrée.",
          en: "Go ahead and park the bike right there by the doorway.",
        },
      },
      {
        speaker: "Du",
        clearDe: "Das Vorderlicht geht leider nicht mehr an, wenn es regnet.",
        streetDe: "Vorne das Licht geht nich mehr an, sobald's regnet.",
        streetNote: {
          fr: "« nicht » perd son -t final (« nich ») à l'oral berlinois (comme « pas / pus » en québécois parlé).",
          en: "'nicht' drops its final '-t' ('nich') in casual Berlin speech.",
        },
        translation: {
          fr: "La lumière avant ne s'allume malheureusement plus quand il pleut.",
          en: "Unfortunately the front headlight no longer turns on when it rains.",
        },
        streetTranslation: {
          fr: "La lumière en avant allume pus dès qu'il mouille.",
          en: "The front light stops coming on the second it rains.",
        },
        v2Token: "geht",
        closingToken: "an",
      },
      {
        speaker: "Mechaniker",
        clearDe: "Kein Problem, ich schaue mir das Kabel heute Nachmittag an.",
        streetDe: "Kein Ding, ich schau mir das Kabel heut Nachmittag an.",
        translation: {
          fr: "Aucun problème, je vérifie le câble cet après-midi.",
          en: "No problem, I will inspect the cable this afternoon.",
        },
        streetTranslation: {
          fr: "Pas de trouble, je regarde le câble tantôt cet après-midi.",
          en: "No biggie, I'll check out the cable this afternoon.",
        },
        v2Token: "schaue",
        closingToken: "an",
      },
    ],
  },
  {
    id: "dlg_berlin_ringbahn_01",
    cefr: "B1",
    district: "Friedrichshain · Ostkreuz",
    title: { fr: "Correspondance sur la Ringbahn S41", en: "Transferring on the S41 Ringbahn" },
    cornelsenTopicId: "corn_a1b1_nebensaetze",
    lines: [
      {
        speaker: "Durchsage",
        clearDe: "Bitte steigen Sie am Ostkreuz um, weil dieser Zug heute am Gesundbrunnen endet.",
        streetDe: "Am Ostkreuz bitte umsteigen, weil der Zug heut schon Gesundbrunnen endet.",
        translation: {
          fr: "Veuillez changer de train à Ostkreuz, parce que ce train termine aujourd'hui à Gesundbrunnen.",
          en: "Please transfer at Ostkreuz because this train terminates at Gesundbrunnen today.",
        },
        streetTranslation: {
          fr: "Changez à Ostkreuz s'il vous plaît, le train arrête déjà à Gesundbrunnen aujourd'hui.",
          en: "Transfer at Ostkreuz please, 'cause this train's stopping short at Gesundbrunnen today.",
        },
        v2Token: "steigen",
        closingToken: "um",
      },
      {
        speaker: "Mitfahrer",
        clearDe: "Wissen Sie zufällig, ob die S42 auf dem gleichen Bahnsteig abfährt?",
        streetDe: "Wissen Se, ob die S42 hier am selben Gleis abfährt?",
        translation: {
          fr: "Savez-vous par hasard si le S42 part du même quai ?",
          en: "Do you happen to know whether the S42 departs from the same platform?",
        },
        streetTranslation: {
          fr: "Savez-vous si la S42 part d'ici sur la même voie ?",
          en: "Do you know if the S42 leaves right off this same track?",
        },
        v2Token: "ob",
        closingToken: "abfährt",
      },
      {
        speaker: "Du",
        clearDe: "Nein, wir müssen eine Treppe nach oben gehen, damit wir die Ringbahn erreichen.",
        streetDe: "Nee, wir müssen eine Treppe hoch, damit wa den Ring kriegen.",
        streetNote: {
          fr: "« Nein » -> « Nee » ; « kriegen » remplace « bekommen / erreichen » exactement comme « pogner (le train / le métro) » au Québec !",
          en: "'Nein' -> 'Nee'; 'kriegen' replaces 'erreichen / bekommen' just like casual American 'catch / grab the train'.",
        },
        translation: {
          fr: "Non, nous devons monter un étage pour prendre la Ringbahn.",
          en: "No, we have to go up one flight of stairs to catch the Ringbahn.",
        },
        streetTranslation: {
          fr: "Pantoute, faut monter l'escalier en haut pour pogner la Ringbahn.",
          en: "Nah, we gotta head up a flight of stairs to catch the Ring.",
        },
      },
    ],
  },
  {
    id: "dlg_berlin_praxis_01",
    cefr: "B1",
    district: "Charlottenburg · Savignyplatz",
    title: { fr: "Accueil à la clinique médicale", en: "Checking In at a Medical Clinic" },
    cornelsenTopicId: "corn_a1b1_verben_praep",
    lines: [
      {
        speaker: "Empfang",
        clearDe: "Haben Sie Ihre Krankenversicherungskarte heute mitgebracht?",
        streetDe: "Ham Se Ihre Versicherungskarte heute dabei?",
        translation: {
          fr: "Avez-vous apporté votre carte d'assurance maladie aujourd'hui ?",
          en: "Did you bring your health insurance card along today?",
        },
        streetTranslation: {
          fr: "Avez-vous votre carte d'assurance maladie sur vous aujourd'hui ?",
          en: "Got your insurance card on you today?",
        },
        v2Token: "Haben",
        closingToken: "mitgebracht",
      },
      {
        speaker: "Du",
        clearDe: "Ja, hier bitte. Ich warte schon seit zwei Wochen auf diesen Termin.",
        streetDe: "Klar, hier. Ich wart schon seit zwei Wochen auf den Termin.",
        translation: {
          fr: "Oui, la voici. J'attends ce rendez-vous depuis deux semaines déjà.",
          en: "Yes, here you go. I have been waiting two weeks for this appointment.",
        },
        streetTranslation: {
          fr: "Bien sûr, tenez. Ça fait déjà deux semaines que j'attends ce rendez-vous-là.",
          en: "Sure, right here. Been waiting two weeks for this slot.",
        },
      },
      {
        speaker: "Empfang",
        clearDe: "Nehmen Sie kurz Platz, die Ärztin ruft Sie gleich auf.",
        streetDe: "Setzen Se sich kurz, die Ärztin ruft Se gleich auf.",
        translation: {
          fr: "Assoyez-vous un instant, la médecin va vous appeler tout de suite.",
          en: "Please take a seat for a moment, the doctor will call you right in.",
        },
        streetTranslation: {
          fr: "Assoyez-vous deux minutes, la docteure vous appelle tout de suite.",
          en: "Grab a seat for a sec, the doctor'll call your name right away.",
        },
        v2Token: "ruft",
        closingToken: "auf",
      },
    ],
  },
  {
    id: "dlg_berlin_wohnung_01",
    cefr: "B2",
    district: "Prenzlauer Berg · Kollwitzkiez",
    title: {
      fr: "Visite d'appart et dépôt de garantie",
      en: "Apartment Viewing and Security Deposit",
    },
    cornelsenTopicId: "corn_b2c1_nomen_verb",
    lines: [
      {
        speaker: "Vermieter",
        clearDe:
          "Die Nebenkosten hängen stark vom Verbrauch ab, deshalb passen wir die Vorauszahlung jährlich an.",
        streetDe:
          "Die Nebenkosten hängen vom Verbrauch ab, deshalb passen wa die Vorauszahlung jedes Jahr an.",
        translation: {
          fr: "Les charges dépendent fortement de la consommation ; c'est pourquoi nous ajustons les versements anticipés chaque année.",
          en: "Utilities depend heavily on consumption, therefore we adjust the monthly advance annually.",
        },
        streetTranslation: {
          fr: "Les charges varient selon la consommation, faque on réajuste l'acompte à chaque année.",
          en: "Utilities swing with usage, so we tweak the monthly advance every year.",
        },
        v2Token: "hängen",
        closingToken: "ab",
      },
      {
        speaker: "Du",
        clearDe:
          "Kommt eine Zahlung der Kaution in drei Raten infrage, sobald wir den Mietvertrag unterschreiben?",
        streetDe: "Kommt 'ne Kaution in drei Raten infrage, sobald wir den Vertrag unterschreiben?",
        translation: {
          fr: "Un paiement du dépôt de garantie en trois versements est-il envisageable dès que nous signons le bail ?",
          en: "Is paying the security deposit in three installments an option once we sign the lease?",
        },
        streetTranslation: {
          fr: "Est-ce que ça marcherait de payer le dépôt en trois versements dès qu'on signe le bail ?",
          en: "Would splitting the deposit into three payments work once we sign the lease?",
        },
        v2Token: "Kommt",
        closingToken: "infrage",
      },
      {
        speaker: "Vermieter",
        clearDe:
          "Selbstverständlich, das sieht das Gesetz vor. Ich gebe Ihnen morgen telefonisch Bescheid.",
        streetDe: "Klar, steht ja so im Gesetz. Ich geb Ihnen morgen kurz Bescheid.",
        translation: {
          fr: "Bien entendu, la loi le prévoit. Je vous confirme le tout demain par téléphone.",
          en: "Of course, the law provides for that. I will let you know by phone tomorrow.",
        },
        streetTranslation: {
          fr: "Certainement, c'est écrit dans la loi. J'vous lâche un coup de fil demain pour confirmer.",
          en: "For sure, that's right in the law. I'll give you a quick ring tomorrow.",
        },
        v2Token: "sieht",
        closingToken: "vor",
      },
    ],
  },
  {
    id: "dlg_berlin_audit_01",
    cefr: "C1",
    district: "Mitte · Potsdamer Platz",
    title: {
      fr: "Réunion d'audit financier et conformité",
      en: "Financial Audit and Compliance Review",
    },
    cornelsenTopicId: "corn_b2c1_konnektoren_c1",
    lines: [
      {
        speaker: "Prüfungsleiter",
        clearDe:
          "Aufgrund der neuen Richtlinie müssen wir nachweisen, wie sich diese Rückstellung zusammensetzt.",
        streetDe:
          "Wegen der neuen Richtlinie müssen wir sauber belegen, wie sich die Rückstellung zusammensetzt.",
        translation: {
          fr: "En raison de la nouvelle directive, nous devons démontrer comment cette provision se détaille.",
          en: "Due to the new directive, we must substantiate how this accrual is composed.",
        },
        streetTranslation: {
          fr: "Avec la nouvelle directive, faut documenter clairement de quoi est montée la provision.",
          en: "Because of the new guideline, we need clean backup showing how this accrual breaks down.",
        },
        v2Token: "wie",
        closingToken: "zusammensetzt",
      },
      {
        speaker: "Du",
        clearDe:
          "Ich habe die Buchungen bereits überprüft; allerdings weicht der Beleg vom Kontoauszug ab.",
        streetDe:
          "Ich hab die Buchungen schon durchgeprüft, allerdings weicht der Beleg vom Auszug ab.",
        translation: {
          fr: "J'ai déjà audité les écritures ; toutefois, la pièce justificative diffère du relevé de compte.",
          en: "I have already audited the journal entries; however, the voucher deviates from the bank statement.",
        },
        streetTranslation: {
          fr: "J'ai déjà repassé les écritures, sauf que la facture balance pas avec le relevé bancaire.",
          en: "I already ran through the entries, though the receipt doesn't tie out to the bank statement.",
        },
        v2Token: "weicht",
        closingToken: "ab",
      },
      {
        speaker: "Prüfungsleiter",
        clearDe: "Gut aufgepasst. Fordern Sie bitte heute noch eine korrigierte Abrechnung an.",
        streetDe: "Stark gesehen. Fordern Se bitte heut noch 'ne korrigierte Abrechnung an.",
        translation: {
          fr: "Bien repéré. Veuillez demander dès aujourd'hui un état de compte corrigé.",
          en: "Good catch. Please request a corrected settlement statement before end of day.",
        },
        streetTranslation: {
          fr: "Bien vu. Demandez donc un état de compte corrigé avant la fin de la journée.",
          en: "Sharp catch. Please ask them for a revised statement today.",
        },
        v2Token: "Fordern",
        closingToken: "an",
      },
    ],
  },
];
