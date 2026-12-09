"use client";

import React from "react";
import { Link, usePathname } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { LangSwitch } from "@/components/ui/LangSwitch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { CommandPalette } from "@/components/ui/CommandPalette";

export const Header: React.FC = () => {
  const t = useTranslations("nav");
  const locale = useLocale();
  const isBn = locale === "bn";
  const pathname = usePathname();

  const isVentures = pathname.startsWith("/ventures");
  const isWriting = pathname.startsWith("/writing");
  const isContact = pathname.startsWith("/contact");

  return (
    <header className="py-3.5 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
      {/* Brand / Left */}
      <Link
        href="/"
        className="text-[15.5px] sm:text-base font-semibold text-text tracking-tight hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm inline-flex items-center gap-2 shrink-0"
      >
        <span className="w-2 h-2 rounded-full bg-accent/80" aria-hidden="true" />
        <span>{t("brand")}</span>
      </Link>

      {/* Right Nav */}
      <nav className="flex flex-wrap items-center gap-x-2 sm:gap-x-3.5 gap-y-2 text-[13.5px] sm:text-sm text-muted">
        <Link
          href="/ventures"
          className={
            isVentures
              ? "text-text font-medium bg-surface border border-border/80 px-2.5 py-1 rounded-md shadow-xs"
              : "hover:text-text px-2 py-1 rounded-md transition-colors"
          }
        >
          {t("ventures")}
        </Link>
        <Link
          href="/writing"
          className={
            isWriting
              ? "text-text font-medium bg-surface border border-border/80 px-2.5 py-1 rounded-md shadow-xs"
              : "hover:text-text px-2 py-1 rounded-md transition-colors"
          }
        >
          {t("writing")}
        </Link>
        <Link
          href="/contact"
          className={
            isContact
              ? "text-text font-medium bg-surface border border-border/80 px-2.5 py-1 rounded-md shadow-xs"
              : "hover:text-text px-2 py-1 rounded-md transition-colors"
          }
        >
          {t("contact")}
        </Link>

        {/* Command Palette Trigger */}
        <CommandPalette isBn={isBn} locale={locale} />

        <span className="text-border select-none" aria-hidden="true">
          ·
        </span>

        <LangSwitch />
        <ThemeToggle />
      </nav>
    </header>
  );
};
