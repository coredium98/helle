import React, { useState } from "react";
import type { LocalizedText, ScobaWidgetKind } from "@helle/corpus";
import { translate, type UiLocale } from "@helle/i18n";
import { AudioIconButton, MacSegmentedControl } from "@helle/ui";

interface SoundKeySpec {
  readonly id: string;
  readonly grapheme: string;
  readonly sampleDe: string;
  readonly cue: LocalizedText;
  readonly detail: LocalizedText;
}

const SOUND_KEYS: readonly SoundKeySpec[] = [
  {
    id: "ei_ie",
    grapheme: "ei vs. ie",
    sampleDe: "der Wein, das Bier",
    cue: { fr: "ei = AÏ · ie = Î long", en: "ei = EYE · ie = long EE" },
    detail: {
      fr: "Fie-toi toujours à la 2e lettre : « Wein » sonne AÏ, « Bier / Sie » sonne Î long.",
      en: "Always pronounce the 2nd letter's name: 'Wein' = EYE, 'Bier / Sie' = long EE.",
    },
  },
  {
    id: "w_v",
    grapheme: "w vs. v",
    sampleDe: "das Wasser, vier Euro",
    cue: { fr: "w = V · v = F", en: "w = V · v = F" },
    detail: {
      fr: "« Wasser » commence par un V franc ; « vier / Vater » commence par un F sourd.",
      en: "'Wasser' starts with crisp V; native 'vier / Vater' starts with unvoiced F.",
    },
  },
  {
    id: "z_s",
    grapheme: "z vs. s-",
    sampleDe: "der Zug, die Zeit, Sie",
    cue: { fr: "z = TS · s + voyelle = Z", en: "z = TS · s + vowel = Z" },
    detail: {
      fr: "« Zug / zahlen » claque toujours TS (comme « tzigane »), jamais Z !",
      en: "'Zug / zahlen' always snaps as TS (like 'pizza'), never buzzed English Z.",
    },
  },
  {
    id: "sch_sp_st",
    grapheme: "sch · sp- · st-",
    sampleDe: "schön, sprechen, die Straße",
    cue: { fr: "sch = CH · sp/st = CHP / CHT", en: "sch = SH · sp/st = SHP / SHT" },
    detail: {
      fr: "En début de mot ou radical, « sp- » et « st- » chuintent automatiquement en CHP et CHT.",
      en: "At the start of a word or stem, 'sp-' and 'st-' automatically shift to SHP and SHT.",
    },
  },
  {
    id: "ch_pair",
    grapheme: "ich vs. Buch",
    sampleDe: "ich möchte, das Buch",
    cue: {
      fr: "après i/e/ä/ö/ü = doux · après a/o/u = guttural",
      en: "after i/e/ä/ö/ü = soft · after a/o/u = back",
    },
    detail: {
      fr: "Dans « ich / möchte », souffle contre le palais (comme le h de « huge »), jamais CH ni K.",
      en: "In 'ich / möchte', hiss softly at the hard palate (like 'huge'); after a/o/u ('Buch / doch'), clear the back of the throat.",
    },
  },
  {
    id: "umlauts",
    grapheme: "ä · ö · ü",
    sampleDe: "spät, schön, fünf Brötchen",
    cue: {
      fr: "ä = è · ö = eu (feu) · ü = u (tuque)",
      en: "ä = eh · ö = rounded er · ü = rounded ee",
    },
    detail: {
      fr: "Atout québécois : ton « eu » et ton « u » francophones sont déjà identiques à « ö » et « ü » !",
      en: "Say 'ee' and round your lips forward into a tight whistle to hit 'ü' ('fünf'); say 'ay' with rounded lips for 'ö' ('schön').",
    },
  },
];

interface SatzklammerSlide {
  readonly id: "simple" | "modal" | "separable" | "perfekt";
  readonly seat1: string;
  readonly pos2: string;
  readonly middle: string;
  readonly closing: string;
  readonly translation: LocalizedText;
  readonly takeaway: LocalizedText;
}

const SATZKLAMMER_SLIDES: readonly SatzklammerSlide[] = [
  {
    id: "simple",
    seat1: "Ich",
    pos2: "kaufe",
    middle: "heute frisches Brot",
    closing: "",
    translation: {
      fr: "J'achète du pain frais aujourd'hui.",
      en: "I am buying fresh bread today.",
    },
    takeaway: {
      fr: "1 seul verbe simple : tout tient en Position 2, l'encoche de fin reste vide.",
      en: "1 simple verb: everything sits in Position 2, leaving the closing post empty.",
    },
  },
  {
    id: "modal",
    seat1: "Ich",
    pos2: "möchte",
    middle: "heute frisches Brot",
    closing: "kaufen.",
    translation: {
      fr: "Je voudrais acheter du pain frais aujourd'hui.",
      en: "I would like to buy fresh bread today.",
    },
    takeaway: {
      fr: "Ajoute « möchte » en Pos. 2 : « kaufen » glisse tout au bout à l'infinitif sans changer !",
      en: "Drop 'möchte' into Pos. 2: 'kaufen' slides cleanly to the end as a raw infinitive!",
    },
  },
  {
    id: "separable",
    seat1: "Der Zug",
    pos2: "fährt",
    middle: "pünktlich um acht Uhr",
    closing: "ab.",
    translation: {
      fr: "Le train part à l'heure à huit heures.",
      en: "The train departs on time at eight o'clock.",
    },
    takeaway: {
      fr: "Verbe séparable (ab·fahren) : le radical « fährt » tient la Pos. 2 et « ab » ferme la tenaille.",
      en: "Separable verb (ab·fahren): stem 'fährt' holds Pos. 2 while 'ab' snaps to the closing post.",
    },
  },
  {
    id: "perfekt",
    seat1: "Der Zug",
    pos2: "ist",
    middle: "pünktlich um acht Uhr",
    closing: "ab·[ge]·fahren.",
    translation: {
      fr: "Le train est parti à l'heure à huit heures.",
      en: "The train departed on time at eight o'clock.",
    },
    takeaway: {
      fr: "Passé parlé (Perfekt) : « ist » prend la Pos. 2 et « ab·ge·fahren » ferme la même tenaille !",
      en: "Spoken past (Perfekt): 'ist' anchors Pos. 2 while 'ab·ge·fahren' closes the exact same bracket!",
    },
  },
];

interface V2Variant {
  readonly id: string;
  readonly buttonLabel: LocalizedText;
  readonly seat1: LocalizedText;
  readonly pos2: string;
  readonly afterPos2: string;
  readonly plainDe: string;
  readonly note: LocalizedText;
}

const V2_VARIANTS: readonly V2Variant[] = [
  {
    id: "subj",
    buttonLabel: { fr: "Ich ...", en: "Ich ..." },
    seat1: { fr: "Ich", en: "Ich" },
    pos2: "fahre",
    afterPos2: "heute mit der U-Bahn ins Büro.",
    plainDe: "Ich fahre heute mit der U-Bahn ins Büro.",
    note: {
      fr: "Sujet au Siège 1 + verbe boulonné au Siège 2.",
      en: "Subject in Seat 1 + finite verb bolted to Seat 2.",
    },
  },
  {
    id: "time",
    buttonLabel: { fr: "Heute ...", en: "Heute ..." },
    seat1: { fr: "Heute", en: "Heute" },
    pos2: "fahre",
    afterPos2: "ich mit der U-Bahn ins Büro.",
    plainDe: "Heute fahre ich mit der U-Bahn ins Büro.",
    note: {
      fr: "« Heute » prend le Siège 1 -> « fahre » refuse de bouger du Siège 2, donc « ich » glisse juste derrière !",
      en: "'Heute' takes Seat 1 -> 'fahre' refuses to leave Seat 2, pushing 'ich' right behind it!",
    },
  },
  {
    id: "place",
    buttonLabel: { fr: "In Berlin ...", en: "In Berlin ..." },
    seat1: { fr: "In Berlin", en: "In Berlin" },
    pos2: "fahre",
    afterPos2: "ich immer mit der U-Bahn.",
    plainDe: "In Berlin fahre ich immer mit der U-Bahn.",
    note: {
      fr: "Même un groupe de lieu compte pour 1 seul bloc au Siège 1 -> verbe immédiatement en Pos. 2 !",
      en: "Even a multi-word place phrase counts as 1 chunk in Seat 1 -> verb strikes in Pos. 2!",
    },
  },
  {
    id: "wfrag",
    buttonLabel: { fr: "Wann ...?", en: "Wann ...?" },
    seat1: { fr: "Wann", en: "Wann" },
    pos2: "fährst",
    afterPos2: "du heute ins Büro?",
    plainDe: "Wann fährst du heute ins Büro?",
    note: {
      fr: "Question en W- : « Wann » au Siège 1 + verbe toujours au Siège 2 !",
      en: "W-Question: 'Wann' in Seat 1 + verb still locked in Seat 2!",
    },
  },
  {
    id: "yesno",
    buttonLabel: { fr: "Oui / Non ?", en: "Yes / No ?" },
    seat1: { fr: "(vide)", en: "(empty)" },
    pos2: "Fährst",
    afterPos2: "du heute mit der U-Bahn?",
    plainDe: "Fährst du heute mit der U-Bahn?",
    note: {
      fr: "Question Oui/Non : on vide le Siège 1 -> le verbe ouvre la phrase sans « est-ce que / do » !",
      en: "Yes/No Question: empty Seat 1 -> the verb opens the clause directly with zero 'do/does'!",
    },
  },
];

export function ScobaInteractiveDiagram({
  kind,
  locale,
  onPlayAudio,
}: {
  kind: ScobaWidgetKind;
  locale: UiLocale;
  onPlayAudio: (germanText: string) => void;
}): React.ReactElement {
  const [activeSoundId, setActiveSoundId] = useState<string>("ei_ie");
  const [svoTab, setSvoTab] = useState<"gender" | "neg">("gender");
  const [skMode, setSkMode] = useState<SatzklammerSlide["id"]>("modal");
  const [caseTab, setCaseTab] = useState<"nom" | "akk" | "dat">("akk");
  const [v2Id, setV2Id] = useState<string>("time");
  const [connMode, setConnMode] = useState<"pos0" | "end" | "pos1">("end");
  const [postureMode, setPostureMode] = useState<"upright" | "flat" | "propulsion">("upright");
  const [monoMode, setMonoMode] = useState<"der" | "ein" | "dat">("ein");

  if (kind === "POSTURE_PROPULSION") {
    const sampleDe =
      postureMode === "upright"
        ? "Die Tasse steht auf dem Tisch. Ich stelle die Tasse auf den Tisch."
        : postureMode === "flat"
          ? "Das Buch liegt auf dem Tisch. Ich lege das Buch auf den Tisch."
          : "Ich gehe zu Fuß zum Bäcker, aber ich fahre mit der U-Bahn ins Büro.";
    return (
      <div className="helle-inset-well helle-stack-sm">
        <MacSegmentedControl
          ariaLabel={translate(locale, "grammar.scobaTitle")}
          value={postureMode}
          onChange={setPostureMode}
          options={[
            { value: "upright", label: translate(locale, "grammar.scoba.posture.upright") },
            { value: "flat", label: translate(locale, "grammar.scoba.posture.flat") },
            { value: "propulsion", label: translate(locale, "grammar.scoba.posture.propulsion") },
          ]}
        />
        <div className="helle-card helle-row-between-wrap">
          <div className="helle-stack-xs">
            <div className="helle-scoba-sentence-track" lang="de">
              {postureMode === "upright" ? (
                <>
                  <span className="helle-scoba-slot-neutral">[Aufrecht ↕]</span>
                  <span className="helle-scoba-slot-v2">steht (Wo · dem)</span>
                  <span className="helle-scoba-slot-end">stellt (Wohin · den)</span>
                </>
              ) : postureMode === "flat" ? (
                <>
                  <span className="helle-scoba-slot-neutral">[Flach ↔]</span>
                  <span className="helle-scoba-slot-v2">liegt (Wo · dem)</span>
                  <span className="helle-scoba-slot-end">legt (Wohin · den)</span>
                </>
              ) : (
                <>
                  <span className="helle-scoba-slot-v2">gehen (zu Fuß)</span>
                  <span className="helle-scoba-slot-end">fahren (Bahn / Auto)</span>
                  <span className="helle-scoba-slot-neutral">fliegen (Flugzeug)</span>
                </>
              )}
            </div>
            <span className="helle-secondary-text" lang="de">
              {sampleDe}
            </span>
          </div>
          <AudioIconButton
            germanText={sampleDe}
            locale={locale}
            label={translate(locale, "inspector.listen")}
            onPlay={() => onPlayAudio(sampleDe)}
          />
        </div>
      </div>
    );
  }

  if (kind === "MONOFLEXION_RELAY") {
    const sampleDe =
      monoMode === "der"
        ? "der kalte Kaffee, das frische Brot"
        : monoMode === "ein"
          ? "ein kalter Kaffee, ein frisches Brot"
          : "mit dem kalten Kaffee, mit einem frischen Brot";
    return (
      <div className="helle-inset-well helle-stack-sm">
        <MacSegmentedControl
          ariaLabel={translate(locale, "grammar.scobaTitle")}
          value={monoMode}
          onChange={setMonoMode}
          options={[
            { value: "der", label: translate(locale, "grammar.scoba.mono.withDer") },
            { value: "ein", label: translate(locale, "grammar.scoba.mono.withEin") },
            { value: "dat", label: translate(locale, "grammar.scoba.mono.dative") },
          ]}
        />
        <div className="helle-card helle-row-between-wrap">
          <div className="helle-stack-xs">
            <div className="helle-scoba-sentence-track" lang="de">
              {monoMode === "der" ? (
                <>
                  <span className="helle-scoba-slot-v2">deR / daS</span>
                  <span className="helle-scoba-slot-neutral">kalt·e / frisch·e (-e)</span>
                  <span className="helle-scoba-slot-neutral">Kaffee / Brot</span>
                </>
              ) : monoMode === "ein" ? (
                <>
                  <span className="helle-scoba-slot-neutral">ein</span>
                  <span className="helle-scoba-slot-v2">kalt·eR / frisch·eS</span>
                  <span className="helle-scoba-slot-neutral">Kaffee / Brot</span>
                </>
              ) : (
                <>
                  <span className="helle-scoba-slot-v2">mit deM / eineM</span>
                  <span className="helle-scoba-slot-neutral">kalt·en / frisch·en (-en)</span>
                  <span className="helle-scoba-slot-neutral">Kaffee / Brot</span>
                </>
              )}
            </div>
            <span className="helle-secondary-text" lang="de">
              {sampleDe}
            </span>
          </div>
          <AudioIconButton
            germanText={sampleDe}
            locale={locale}
            label={translate(locale, "inspector.listen")}
            onPlay={() => onPlayAudio(sampleDe)}
          />
        </div>
      </div>
    );
  }

  if (kind === "SOUND_BOARD") {
    const activeSound = SOUND_KEYS.find((s) => s.id === activeSoundId) ?? SOUND_KEYS[0];
    if (!activeSound) return <div />;
    return (
      <div className="helle-inset-well helle-stack-sm">
        <span className="helle-meta-caption">{translate(locale, "grammar.scoba.sounds.hint")}</span>
        <div className="helle-scoba-chip-grid">
          {SOUND_KEYS.map((sk) => (
            <button
              key={sk.id}
              type="button"
              className="helle-scoba-tile"
              data-active={sk.id === activeSound.id}
              onClick={() => {
                setActiveSoundId(sk.id);
                onPlayAudio(sk.sampleDe);
              }}
            >
              <strong lang="de">{sk.grapheme}</strong>
              <span className="helle-meta-caption">{sk.cue[locale]}</span>
            </button>
          ))}
        </div>
        <div className="helle-card helle-row-between-wrap">
          <div className="helle-stack-xs">
            <strong lang="de">{activeSound.sampleDe}</strong>
            <span className="helle-secondary-text">{activeSound.detail[locale]}</span>
          </div>
          <AudioIconButton
            germanText={activeSound.sampleDe}
            locale={locale}
            label={translate(locale, "inspector.listen")}
            onPlay={() => onPlayAudio(activeSound.sampleDe)}
          />
        </div>
      </div>
    );
  }

  if (kind === "SVO_GENDER_NEGATION") {
    return (
      <div className="helle-inset-well helle-stack-sm">
        <MacSegmentedControl
          ariaLabel={translate(locale, "grammar.scobaTitle")}
          value={svoTab}
          onChange={setSvoTab}
          options={[
            { value: "gender", label: translate(locale, "grammar.scoba.svo.tabGender") },
            { value: "neg", label: translate(locale, "grammar.scoba.svo.tabNegation") },
          ]}
        />
        {svoTab === "gender" ? (
          <div className="helle-grid-3">
            <button
              type="button"
              className="helle-scoba-tile"
              onClick={() => onPlayAudio("der Mieter, der U-Bahn-Plan")}
            >
              <span className="helle-tag-chip">
                {locale === "fr" ? "DER (Masculin)" : "DER (Masculine)"}
              </span>
              <strong lang="de">-er · -ling · -ismus</strong>
              <span className="helle-secondary-text" lang="de">
                die U-Bahn + <strong>der Plan</strong> = <strong>der</strong> U-Bahn-Plan
              </span>
            </button>
            <button
              type="button"
              className="helle-scoba-tile"
              onClick={() => onPlayAudio("die Wohnung, die Rechnung, die Möglichkeit")}
            >
              <span className="helle-tag-chip">
                {locale === "fr" ? "DIE (100 % Féminin)" : "DIE (100% Feminine)"}
              </span>
              <strong lang="de">-ung · -heit · -keit · -tion</strong>
              <span className="helle-secondary-text" lang="de">
                die Woh·nung · die Rech·nung · die Kau·tion
              </span>
            </button>
            <button
              type="button"
              className="helle-scoba-tile"
              onClick={() => onPlayAudio("das Brötchen, das Essen, das Dokument")}
            >
              <span className="helle-tag-chip">
                {locale === "fr" ? "DAS (100 % Neutre)" : "DAS (100% Neuter)"}
              </span>
              <strong lang="de">
                {locale === "fr" ? "-chen · -ment · Infinitif" : "-chen · -ment · Infinitive"}
              </strong>
              <span className="helle-secondary-text" lang="de">
                das Bröt·chen · das Es·sen · das Do·ku·ment
              </span>
            </button>
          </div>
        ) : (
          <div className="helle-grid-2">
            <button
              type="button"
              className="helle-scoba-tile"
              onClick={() => onPlayAudio("Ich habe leider kein Bargeld und keine Zeit.")}
            >
              <strong lang="de">
                {locale === "fr" ? "kein / keine (+ Nom)" : "kein / keine (+ Noun)"}
              </strong>
              <span className="helle-secondary-text">
                {locale === "fr"
                  ? "Remplace « pas de + nom » : kein Bargeld (neutre/masc.), keine Zeit (fém./plur.)."
                  : "Negates indefinite nouns ('no + noun'): kein Bargeld, keine Zeit."}
              </span>
              <span className="helle-meta-caption" lang="de">
                Ich habe kein Bargeld und keine Zeit.
              </span>
            </button>
            <button
              type="button"
              className="helle-scoba-tile"
              onClick={() => onPlayAudio("Ich verstehe das leider nicht.")}
            >
              <strong lang="de">
                {locale === "fr" ? "nicht (+ Verbe / Adjectif)" : "nicht (+ Verb / Adjective)"}
              </strong>
              <span className="helle-secondary-text">
                {locale === "fr"
                  ? "Nie l'action ou un adjectif : se place après l'objet ou juste devant l'adjectif."
                  : "Negates the action or an adjective: sits at the end or right before the adjective."}
              </span>
              <span className="helle-meta-caption" lang="de">
                Ich verstehe das nicht. Das ist nicht teuer.
              </span>
            </button>
          </div>
        )}
      </div>
    );
  }

  if (kind === "SATZKLAMMER_4WAY") {
    const slide = SATZKLAMMER_SLIDES.find((s) => s.id === skMode) ?? SATZKLAMMER_SLIDES[1];
    if (!slide) return <div />;
    const plain =
      `${slide.seat1} ${slide.pos2} ${slide.middle} ${slide.closing.replaceAll("·[ge]·", "ge")}`.trim();
    return (
      <div className="helle-inset-well helle-stack-sm">
        <MacSegmentedControl
          ariaLabel={translate(locale, "grammar.scobaTitle")}
          value={skMode}
          onChange={setSkMode}
          options={[
            { value: "simple", label: translate(locale, "grammar.scoba.sk.simple") },
            { value: "modal", label: translate(locale, "grammar.scoba.sk.modal") },
            { value: "separable", label: translate(locale, "grammar.scoba.sk.separable") },
            { value: "perfekt", label: translate(locale, "grammar.scoba.sk.perfekt") },
          ]}
        />
        <div className="helle-card helle-stack-sm">
          <div className="helle-scoba-sentence-track" lang="de">
            <span className="helle-scoba-slot-neutral">{slide.seat1}</span>
            <span className="helle-scoba-slot-v2">Pos. 2 : {slide.pos2}</span>
            <span className="helle-scoba-slot-neutral">{slide.middle}</span>
            {slide.closing ? (
              <span className="helle-scoba-slot-end">{slide.closing}</span>
            ) : (
              <span className="helle-scoba-slot-empty">
                {locale === "fr" ? "(fin ouverte)" : "(open end)"}
              </span>
            )}
          </div>
          <div className="helle-row-between-wrap">
            <div className="helle-stack-xs">
              <strong>{slide.translation[locale]}</strong>
              <span className="helle-secondary-text">{slide.takeaway[locale]}</span>
            </div>
            <AudioIconButton
              germanText={plain}
              locale={locale}
              label={translate(locale, "inspector.listen")}
              onPlay={() => onPlayAudio(plain)}
            />
          </div>
        </div>
      </div>
    );
  }

  if (kind === "CASE_ROLES_SPACE") {
    const sampleDe =
      caseTab === "nom"
        ? "Der Zug kommt jetzt."
        : caseTab === "akk"
          ? "Ich trinke einen Kaffee und gehe in den Park."
          : "Ich sitze mit dem Nachbarn im Park.";
    return (
      <div className="helle-inset-well helle-stack-sm">
        <MacSegmentedControl
          ariaLabel={translate(locale, "grammar.scobaTitle")}
          value={caseTab}
          onChange={setCaseTab}
          options={[
            { value: "nom", label: translate(locale, "grammar.scoba.cases.nom") },
            { value: "akk", label: translate(locale, "grammar.scoba.cases.akk") },
            { value: "dat", label: translate(locale, "grammar.scoba.cases.dat") },
          ]}
        />
        <div className="helle-card helle-row-between-wrap">
          {caseTab === "nom" ? (
            <div className="helle-stack-xs">
              <strong lang="de">der · die · das (ein · eine · ein)</strong>
              <span className="helle-secondary-text">
                {locale === "fr"
                  ? "L'acteur de la phrase : « Der Zug kommt » (Qui arrive ? Le train)."
                  : "The actor / subject performing the verb: 'Der Zug kommt'."}
              </span>
            </div>
          ) : caseTab === "akk" ? (
            <div className="helle-stack-xs">
              <strong lang="de">
                {locale === "fr"
                  ? "den / einen (masc.) · die · das (inchangés !)"
                  : "den / einen (masc.) · die · das (unchanged!)"}
              </strong>
              <span className="helle-secondary-text">
                {locale === "fr"
                  ? "SEUL le masculin change (-en) ! Sert pour l'objet direct (« einen Kaffee ») ET pour franchir une frontière (Wohin ? -> « in den Park »)."
                  : "ONLY masculine changes (-en)! Marks direct objects ('einen Kaffee') AND boundary-crossing motion (Wohin? -> 'in den Park')."}
              </span>
            </div>
          ) : (
            <div className="helle-stack-xs">
              <strong lang="de">
                {locale === "fr"
                  ? "dem (masc.) · der (fém.) · dem (neutre) · den + -n (plur.)"
                  : "dem (masc.) · der (fem.) · dem (neut.) · den + -n (plur.)"}
              </strong>
              <span className="helle-secondary-text">
                {locale === "fr"
                  ? "Position immobile sur place (Wo ? -> « im [in dem] Park ») et après mit, nach, bei, seit, von, zu, aus (« mit dem Nachbarn »)."
                  : "Static location inside a zone (Wo? -> 'im [in dem] Park') and after mit, nach, bei, seit, von, zu, aus."}
              </span>
            </div>
          )}
          <AudioIconButton
            germanText={sampleDe}
            locale={locale}
            label={translate(locale, "inspector.listen")}
            onPlay={() => onPlayAudio(sampleDe)}
          />
        </div>
      </div>
    );
  }

  if (kind === "V2_SLOT_MOVER") {
    const v = V2_VARIANTS.find((x) => x.id === v2Id) ?? V2_VARIANTS[1];
    if (!v) return <div />;
    return (
      <div className="helle-inset-well helle-stack-sm">
        <span className="helle-meta-caption">{translate(locale, "grammar.scoba.v2.hint")}</span>
        <div className="helle-row-wrap">
          {V2_VARIANTS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="helle-pill-btn"
              data-primary={item.id === v.id ? "true" : undefined}
              onClick={() => {
                setV2Id(item.id);
                onPlayAudio(item.plainDe);
              }}
            >
              {item.buttonLabel[locale]}
            </button>
          ))}
        </div>
        <div className="helle-card helle-row-between-wrap">
          <div className="helle-stack-xs">
            <div className="helle-scoba-sentence-track" lang="de">
              <span className="helle-scoba-slot-neutral">{v.seat1[locale]}</span>
              <span className="helle-scoba-slot-v2">Pos. 2 : {v.pos2}</span>
              <span className="helle-scoba-slot-neutral">{v.afterPos2}</span>
            </div>
            <span className="helle-secondary-text">{v.note[locale]}</span>
          </div>
          <AudioIconButton
            germanText={v.plainDe}
            locale={locale}
            label={translate(locale, "inspector.listen")}
            onPlay={() => onPlayAudio(v.plainDe)}
          />
        </div>
      </div>
    );
  }

  const connDe =
    connMode === "pos0"
      ? "Ich nehme die U-Bahn, denn es regnet heute."
      : connMode === "end"
        ? "Ich nehme die U-Bahn, weil es heute regnet."
        : "Es regnet heute, deshalb nehme ich die U-Bahn.";

  return (
    <div className="helle-inset-well helle-stack-sm">
      <MacSegmentedControl
        ariaLabel={translate(locale, "grammar.scobaTitle")}
        value={connMode}
        onChange={setConnMode}
        options={[
          { value: "pos0", label: translate(locale, "grammar.scoba.conn.pos0") },
          { value: "end", label: translate(locale, "grammar.scoba.conn.end") },
          { value: "pos1", label: translate(locale, "grammar.scoba.conn.pos1") },
        ]}
      />
      <div className="helle-card helle-row-between-wrap">
        <div className="helle-stack-xs">
          {connMode === "pos0" ? (
            <div className="helle-scoba-sentence-track" lang="de">
              <span className="helle-scoba-slot-neutral">..., denn</span>
              <span className="helle-scoba-slot-neutral">es</span>
              <span className="helle-scoba-slot-v2">regnet</span>
              <span className="helle-scoba-slot-neutral">heute.</span>
            </div>
          ) : connMode === "end" ? (
            <div className="helle-scoba-sentence-track" lang="de">
              <span className="helle-scoba-slot-end">..., weil</span>
              <span className="helle-scoba-slot-neutral">es heute</span>
              <span className="helle-scoba-slot-v2">
                {locale === "fr" ? "regnet. (fin !)" : "regnet. (end!)"}
              </span>
            </div>
          ) : (
            <div className="helle-scoba-sentence-track" lang="de">
              <span className="helle-scoba-slot-neutral">..., deshalb</span>
              <span className="helle-scoba-slot-v2">nehme</span>
              <span className="helle-scoba-slot-neutral">ich die U-Bahn.</span>
            </div>
          )}
          <span className="helle-secondary-text">
            {connMode === "pos0"
              ? locale === "fr"
                ? "und, aber, oder, denn comptent pour Position 0 : la phrase garde son ordre normal."
                : "und, aber, oder, denn count as Position 0: normal clause order follows."
              : connMode === "end"
                ? locale === "fr"
                  ? "weil, dass, wenn, ob, obwohl propulsent le verbe conjugué tout au bout (et ressoudent les séparables : abfährt) !"
                  : "weil, dass, wenn, ob, obwohl pull the conjugated verb to the very end (welding separables back together: abfährt)!"
                : locale === "fr"
                  ? "deshalb, trotzdem occupent le Siège 1 : le verbe frappe tout de suite après !"
                  : "deshalb, trotzdem occupy Seat 1: the finite verb strikes immediately next!"}
          </span>
        </div>
        <AudioIconButton
          germanText={connDe}
          locale={locale}
          label={translate(locale, "inspector.listen")}
          onPlay={() => onPlayAudio(connDe)}
        />
      </div>
    </div>
  );
}
