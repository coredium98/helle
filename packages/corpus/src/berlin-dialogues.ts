import type { BerlinDialogue } from "./schemas";

export const BERLIN_DIALOGUES: BerlinDialogue[] = [
  {
    id: "dlg_berlin_spaeti_01",
    cefr: "A1",
    district: "Kreuzberg · Oranienstraße",
    title: { fr: "Au Späti du coin après 22 h", en: "At the corner Späti after 10 PM" },
    cornelsenTopicId: "corn_a1b1_satzklammer_trennbar",
    lines: [
      {
        speaker: "Verkäufer",
        clearDe: "Hallo! Was darf es sein? Haben wir alles da.",
        streetDe: "Na! Was darf's sein? Ham wa alles da.",
        streetNote: {
          fr: "« Na! » = salut berlinois universel ; « Haben wir » se contracte en « Ham wa ».",
          en: "'Na!' = universal Berlin greeting; 'Haben wir' contracts to 'Ham wa'.",
        },
        translation: {
          fr: "Salut ! Qu'est-ce qu'il te faut ? On a tout ce qu'il faut.",
          en: "Hey! What can I get you? We have everything here.",
        },
      },
      {
        speaker: "Du",
        clearDe: "Ich nehme eine Apfelschorle mit und zahle bitte mit Karte.",
        streetDe: "Ich nehm 'ne Apfelschorle mit und zahl mit Karte, bitte.",
        streetNote: {
          fr: "« eine » devient « 'ne », et le -e final de « nehme / zahle » tombe à l'oral.",
          en: "'eine' drops to ''ne', and first-person '-e' drops in natural speech.",
        },
        translation: {
          fr: "J'emporte un jus de pomme pétillant et je paie par carte, s'il vous plaît.",
          en: "I will take an apple spritzer to go and pay by card, please.",
        },
        v2Token: "nehme",
        closingToken: "mit",
      },
      {
        speaker: "Verkäufer",
        clearDe: "Kartenzahlung geht erst ab fünf Euro, sonst mache ich heute eine Ausnahme.",
        streetDe: "Karte geht erst ab fünfe, aber heut mach ich mal 'ne Ausnahme.",
        translation: {
          fr: "La carte passe seulement à partir de cinq euros, mais aujourd'hui je fais une exception.",
          en: "Card starts at five euros, otherwise today I will make an exception.",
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
          fr: "En boulangerie berlinoise, « Wer bekommt/kriegt? » signifie « À qui le tour ? ».",
          en: "In Berlin bakeries, 'Wer bekommt/kriegt?' means 'Who is next in line?'.",
        },
        translation: {
          fr: "Bonjour ! Au client suivant, s'il vous plaît.",
          en: "Good morning! Next customer, please.",
        },
      },
      {
        speaker: "Du",
        clearDe: "Ich hätte gern zwei frische Brötchen und trinke meinen Kaffee gleich hier aus.",
        streetDe: "Zwei Schrippen bitte, und den Kaffee trink ich gleich hier aus.",
        streetNote: {
          fr: "À Berlin, « das Brötchen » s'appelle traditionnellement « die Schrippe ».",
          en: "In Berlin, a classic bread roll ('das Brötchen') is called 'die Schrippe'.",
        },
        translation: {
          fr: "Je voudrais deux petits pains frais et je finis mon café directement sur place.",
          en: "I would like two fresh rolls and I will finish my coffee right here.",
        },
        v2Token: "trinke",
        closingToken: "aus",
      },
      {
        speaker: "Bäckerin",
        clearDe: "Sehr gern. Setzen Sie sich einfach an das Fenster.",
        streetDe: "Gerne doch. Setzen Se sich ruhig ans Fenster.",
        translation: {
          fr: "Avec plaisir. Installez-vous simplement près de la fenêtre.",
          en: "Gladly. Just grab a seat right by the window.",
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
          fr: "« Guten Morgen » -> « Morgen » ; « Haben Sie » -> « Ham Se ».",
          en: "'Guten Morgen' -> 'Morgen'; 'Haben Sie' -> 'Ham Se'.",
        },
        translation: {
          fr: "Bonjour. Avez-vous déjà rempli complètement le formulaire d'inscription ?",
          en: "Good morning. Have you already filled out the registration form completely?",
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
          fr: "Oui, j'ai emménagé la semaine dernière et j'apporte l'attestation du propriétaire.",
          en: "Yes, I moved in last week and brought the landlord confirmation along.",
        },
        v2Token: "bin",
        closingToken: "eingezogen",
      },
      {
        speaker: "Sachbearbeiterin",
        clearDe: "Perfekt. Ich drucke Ihre Meldebescheinigung sofort aus.",
        streetDe: "Passt. Ich druck Ihre Meldebescheinigung gleich aus.",
        translation: {
          fr: "Parfait. J'imprime votre certificat de domicile tout de suite.",
          en: "Perfect. I am printing out your registration certificate right away.",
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
          en: "Please put the bike right next to the entrance (movement -> den).",
        },
      },
      {
        speaker: "Du",
        clearDe: "Das Vorderlicht geht leider nicht mehr an, wenn es regnet.",
        streetDe: "Vorne das Licht geht nich mehr an, sobald's regnet.",
        streetNote: {
          fr: "« nicht » perd souvent son -t final (« nich ») dans le parlé berlinois.",
          en: "'nicht' often drops its final '-t' ('nich') in casual Berlin speech.",
        },
        translation: {
          fr: "Le phare avant ne s'allume malheureusement plus quand il pleut.",
          en: "Unfortunately the front light no longer turns on when it rains.",
        },
        v2Token: "geht",
        closingToken: "an",
      },
      {
        speaker: "Mechaniker",
        clearDe: "Kein Problem, ich schaue mir das Kabel heute Nachmittag an.",
        streetDe: "Kein Ding, ich schau mir das Kabel heut Nachmittag an.",
        translation: {
          fr: "Aucun problème, je regarde le câble cet après-midi.",
          en: "No problem, I will inspect the cable this afternoon.",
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
    title: { fr: "Changement sur la Ringbahn S41", en: "Transferring on the S41 Ringbahn" },
    cornelsenTopicId: "corn_a1b1_nebensaetze",
    lines: [
      {
        speaker: "Durchsage",
        clearDe: "Bitte steigen Sie am Ostkreuz um, weil dieser Zug heute am Gesundbrunnen endet.",
        streetDe: "Am Ostkreuz bitte umsteigen, weil der Zug heut schon Gesundbrunnen endet.",
        translation: {
          fr: "Veuillez changer à Ostkreuz, parce que ce train termine aujourd'hui à Gesundbrunnen.",
          en: "Please transfer at Ostkreuz because this train terminates at Gesundbrunnen today.",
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
        v2Token: "ob",
        closingToken: "abfährt",
      },
      {
        speaker: "Du",
        clearDe: "Nein, wir müssen eine Treppe nach oben gehen, damit wir die Ringbahn erreichen.",
        streetDe: "Nee, wir müssen eine Treppe hoch, damit wa den Ring kriegen.",
        streetNote: {
          fr: "« Nein » -> « Nee » ; « bekommen/erreichen » est très souvent remplacé par « kriegen » à l'oral.",
          en: "'Nein' -> 'Nee'; 'kriegen' replaces 'bekommen/erreichen' constantly in spoken German.",
        },
        translation: {
          fr: "Non, nous devons monter un escalier pour attraper le Ringbahn.",
          en: "No, we have to go up one flight of stairs to catch the Ringbahn.",
        },
      },
    ],
  },
  {
    id: "dlg_berlin_praxis_01",
    cefr: "B1",
    district: "Charlottenburg · Savignyplatz",
    title: { fr: "Accueil au cabinet médical", en: "Checking In at a Medical Clinic" },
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
        v2Token: "Haben",
        closingToken: "mitgebracht",
      },
      {
        speaker: "Du",
        clearDe: "Ja, hier bitte. Ich warte schon seit zwei Wochen auf diesen Termin.",
        streetDe: "Klar, hier. Ich wart schon seit zwei Wochen auf den Termin.",
        translation: {
          fr: "Oui, voici. J'attends ce rendez-vous depuis deux semaines déjà.",
          en: "Yes, here you go. I have been waiting two weeks for this appointment.",
        },
      },
      {
        speaker: "Empfang",
        clearDe: "Nehmen Sie kurz Platz, die Ärztin ruft Sie gleich auf.",
        streetDe: "Setzen Se sich kurz, die Ärztin ruft Se gleich auf.",
        translation: {
          fr: "Prenez place un instant, la médecin vous appelle tout de suite.",
          en: "Please take a seat for a moment, the doctor will call you right in.",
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
      fr: "Visite d'appartement et dépôt de garantie",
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
          fr: "Les charges dépendent fortement de la consommation ; c'est pourquoi nous ajustons l'acompte chaque année.",
          en: "Utilities depend heavily on consumption, therefore we adjust the advance payment annually.",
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
          fr: "Un paiement de la caution en trois versements est-il envisageable dès que nous signons le bail ?",
          en: "Is paying the deposit in three installments an option once we sign the lease?",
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
          fr: "Bien entendu, la loi le prévoit. Je vous tiens au courant demain par téléphone.",
          en: "Of course, the law provides for that. I will let you know by phone tomorrow.",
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
          fr: "En raison de la nouvelle directive, nous devons démontrer comment cette provision se compose.",
          en: "Due to the new directive, we must substantiate how this provision is composed.",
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
          fr: "J'ai déjà vérifié les écritures ; toutefois, la pièce justificative s'écarte du relevé bancaire.",
          en: "I have already audited the journal entries; however, the voucher deviates from the bank statement.",
        },
        v2Token: "weicht",
        closingToken: "ab",
      },
      {
        speaker: "Prüfungsleiter",
        clearDe: "Gut aufgepasst. Fordern Sie bitte heute noch eine korrigierte Abrechnung an.",
        streetDe: "Stark gesehen. Fordern Se bitte heut noch 'ne korrigierte Abrechnung an.",
        translation: {
          fr: "Bien vu. Veuillez demander dès aujourd'hui un décompte corrigé.",
          en: "Good catch. Please request a corrected statement before end of day.",
        },
        v2Token: "Fordern",
        closingToken: "an",
      },
    ],
  },
];
