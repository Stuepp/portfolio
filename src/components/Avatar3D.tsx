"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Coffee, Rotate3d } from "lucide-react";
import { useLocale } from "./LocaleContext";

const Avatar3DCanvas = dynamic(
  () => import("./avatar3d/Avatar3DCanvas").then((mod) => mod.Avatar3DCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center font-mono text-xs text-text-secondary">
        3D...
      </div>
    ),
  }
);

export function Avatar3D() {
  const { locale, t } = useLocale();
  const [sips, setSips] = useState(0);

  const sipMessage =
    locale === "en"
      ? sips === 0
        ? t.hero.avatarCaption
        : `Chimarrão sip #${sips} · ready to ship!`
      : sips === 0
        ? t.hero.avatarCaption
        : `Gole #${sips} de chimarrão · pronto pro deploy!`;

  return (
    <figure className="mx-auto flex w-full max-w-[340px] flex-col items-center sm:max-w-[380px]">
      <div className="card-surface relative aspect-square w-full overflow-hidden rounded-3xl border-2 border-border-strong bg-surface shadow-sm">
        <Avatar3DCanvas sipTrigger={sips} ariaLabel={t.hero.avatarAlt} />

        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-border bg-bg/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-text-secondary"
        >
          <Rotate3d className="h-3.5 w-3.5 text-brand" />
          <span>3D · Drag</span>
        </span>
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setSips((count) => count + 1)}
          aria-label={t.hero.avatarFunTip}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-gold-border bg-gold-bg px-3.5 py-1.5 font-mono text-xs font-semibold text-gold-text transition-colors hover:border-brand cursor-pointer"
        >
          <Coffee className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span aria-live="polite">{sipMessage}</span>
        </button>
      </figcaption>
    </figure>
  );
}
