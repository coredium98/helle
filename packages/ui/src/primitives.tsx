import React from "react";
import { translate, type UiLocale } from "@helle/i18n";
import { SfIcon } from "./icons";

export function AudioIconButton({
  germanText,
  locale,
  label,
  primary = false,
  onPlay,
}: {
  germanText: string;
  locale: UiLocale;
  label?: string;
  primary?: boolean;
  onPlay: () => void;
}): React.ReactElement {
  return (
    <button
      type="button"
      className="helle-audio-icon-btn"
      data-primary={primary || undefined}
      aria-label={translate(locale, "inspector.listenItemAria", { text: germanText })}
      title={translate(locale, "inspector.listenItemAria", { text: germanText })}
      onClick={(ev) => {
        ev.stopPropagation();
        onPlay();
      }}
    >
      <SfIcon name="speaker.wave.2" size={14} />
      {label ? <span>{label}</span> : null}
    </button>
  );
}

export function MacSegmentedControl<T extends string>({
  options,
  value,
  ariaLabel,
  fullWidth = false,
  onChange,
}: {
  options: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  ariaLabel: string;
  fullWidth?: boolean;
  onChange: (next: T) => void;
}): React.ReactElement {
  return (
    <div
      className={`helle-mac-segmented${fullWidth ? " helle-mac-segmented-full" : ""}`}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className="helle-mac-seg-item"
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function MacSwitch({
  checked,
  ariaLabel,
  onChange,
}: {
  checked: boolean;
  ariaLabel: string;
  onChange: (next: boolean) => void;
}): React.ReactElement {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      className="helle-mac-switch"
      onClick={() => onChange(!checked)}
    >
      <span className="helle-mac-switch-thumb" />
    </button>
  );
}

export function InspectorSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.ReactElement {
  return (
    <section className="helle-inspector-section">
      <div className="helle-inspector-section-title">{title}</div>
      {children}
    </section>
  );
}
