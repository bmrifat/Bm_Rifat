"use client";

import React from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export const Footer: React.FC = () => {
  const t = useTranslations("footer");

  return (
    <footer className="mt-20 pt-8 pb-14 border-t border-border/70 text-[13px] text-muted space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-serif font-semibold text-text">BM Rifat</span>
          <span className="text-border">·</span>
          <span className="text-xs font-mono text-gold/85 bg-gold/10 px-2 py-0.5 rounded border border-gold/20">
            Sovereign Healthcare Infrastructure
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <span>© 2026</span>
          <Link
            href="/contact"
            className="hover:text-text transition-colors underline underline-offset-4 decoration-border/80 hover:decoration-text"
          >
            {t("privacy")}
          </Link>
          <Link
            href="/admin"
            className="hover:text-gold transition-colors text-xs opacity-80 hover:opacity-100 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface/60 border border-border/70 hover:border-gold/40"
            title="Executive Telemetry Console"
          >
            <span>Telemetry</span>
            <span className="w-1.5 h-1.5 rounded-full bg-live inline-block" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
};
