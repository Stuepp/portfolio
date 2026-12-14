"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { useLocale } from "./LocaleContext";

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
    <figure className="mx-auto flex w-full max-w-[320px] flex-col items-center sm:max-w-[360px]">
      <button
        type="button"
        onClick={() => setSips((count) => count + 1)}
        aria-label={t.hero.avatarFunTip}
        className="group relative w-full overflow-hidden rounded-3xl border-2 border-border-strong bg-[#f8fafc] p-2 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:border-brand cursor-pointer"
      >
        <div className="avatar-float relative aspect-square w-full overflow-hidden rounded-2xl">
          <Image
            src="/avatar-stuepp.webp"
            alt={t.hero.avatarAlt}
            width={640}
            height={640}
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 304px, 344px"
            className="h-full w-full object-cover"
          />
        </div>
      </button>

      <figcaption
        aria-live="polite"
        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-gold-border bg-gold-bg px-3 py-1 font-mono text-xs font-semibold text-gold-text"
      >
        <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{sipMessage}</span>
      </figcaption>
    </figure>
  );
}
