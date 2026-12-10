import React from "react";
import { setRequestLocale } from "next-intl/server";
import { Link, routing } from "@/i18n/routing";
import { profile } from "@/data/profile";
import { ventures } from "@/data/ventures";
import { timeline } from "@/data/timeline";
import { books } from "@/data/books";
import { galleryItems } from "@/data/gallery";
import { posts } from "@/data/posts";
import { StatusDot } from "@/components/ui/StatusDot";
import { PortraitLightbox } from "@/components/ui/PortraitLightbox";
import { PassionsSection } from "@/components/ui/PassionsSection";
import { TimelineSection } from "@/components/ui/TimelineSection";
import { GallerySection } from "@/components/ui/GallerySection";
import { QuickContactBar } from "@/components/ui/QuickContactBar";
import { ExecutiveProofStats } from "@/components/ui/ExecutiveProofStats";
import { FeaturedEssaysSection } from "@/components/ui/FeaturedEssaysSection";
import { SystemStackMatrix } from "@/components/ui/SystemStackMatrix";
import {
  ArrowUpRight,
  ShieldCheck,
  Cpu,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "@/components/ui/Icons";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isBn = locale === "bn";
  const loc = isBn ? "bn" : "en";

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      {/* 1. HERO & VISION */}
      <section className="space-y-6">
        {/* Top bar: Portrait & Executive Operational Beacon */}
        <div className="flex items-center justify-between gap-4">
          <PortraitLightbox
            src={profile.avatar || "/rifat.jpg"}
            alt={`${profile.name} - Software Developer & Tech Entrepreneur`}
            name={profile.name}
            isBn={isBn}
          />

          <div className="flex flex-col items-end gap-1.5 text-right">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs futuristic-card border border-gold/30 text-muted shadow-soft">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-live" />
              </span>
              <span className="text-text font-medium text-xs sm:text-[13px] tracking-tight">
                {isBn ? "ঢাকা · সক্রিয় আর্কিটেকচার ও উদ্ভাবন" : "Dhaka · Building Sovereign Systems"}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-muted/80">
              <span className="text-gold/90">SYS.ID // BM-01</span>
              <span aria-hidden="true">·</span>
              <span>23.8103° N, 90.4125° E</span>
            </div>
          </div>
        </div>

        {/* Identity Headings */}
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold/10 border border-gold/25 text-xs font-mono uppercase tracking-widest text-gold font-semibold">
            <span>Founder &amp; System Architect</span>
          </div>
          <h1 className="text-4xl sm:text-[48px] font-semibold tracking-tight font-serif leading-tight text-balance bg-gradient-to-r from-text via-text to-gold bg-clip-text text-transparent">
            {profile.name}
          </h1>
          <p className="text-lg sm:text-[20px] text-muted font-normal leading-snug text-balance">
            {profile.tagline[loc]}
          </p>
        </div>

        {/* Executive Bio */}
        <p className="text-[17px] sm:text-[18px] text-text/90 leading-[1.8] max-w-prose">
          {profile.bio[loc]}
        </p>

        {/* Founder Thesis / Core Manifesto Box */}
        {profile.thesis && (
          <div className="futuristic-card p-5 sm:p-6 rounded-2xl border border-gold/30 shadow-soft relative overflow-hidden">
            <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-gold via-accent to-gold" />
            <div className="flex items-center justify-between gap-2 pb-2 pl-2">
              <span className="text-[11.5px] font-mono uppercase tracking-widest text-gold font-semibold">
                [ CORE THESIS // SOVEREIGN MANIFESTO ]
              </span>
              <span className="text-[11px] font-mono text-muted/70 hidden sm:inline">
                170M+ CITIZENS
              </span>
            </div>
            <p className="text-[15.5px] sm:text-[17.5px] text-text/95 italic font-serif leading-relaxed pl-2">
              &ldquo;{profile.thesis[loc]}&rdquo;
            </p>
          </div>
        )}

        {/* Executive Proof Metrics */}
        <ExecutiveProofStats isBn={isBn} />

        {/* Quick Presence & Direct Connection with Instant Copy */}
        <QuickContactBar
          email={profile.email}
          phone={profile.phone}
          displayPhone={profile.displayPhone}
          github={profile.github}
          linkedin={profile.linkedin}
          isBn={isBn}
        />
      </section>

      {/* 2. VENTURES (SOVEREIGN PLATFORMS) */}
      <section className="space-y-5 pt-10 border-t border-border/70">
        <div className="flex items-center justify-between gap-3 pb-1">
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-xs text-gold font-semibold">01</span>
            <span className="text-border">//</span>
            <h2 className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-muted/90 font-semibold">
              {isBn ? "উদ্যোগ ও প্ল্যাটফর্মসমূহ" : "Ventures & Platforms"}
            </h2>
          </div>
          <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-border/80 to-transparent" aria-hidden="true" />
          <span className="text-xs text-muted/70 font-mono shrink-0">
            {ventures.length} {isBn ? "টি অবকাঠামো প্ল্যাটফর্ম" : "Sovereign Systems"}
          </span>
        </div>

        <div className="space-y-3">
          {ventures.map((venture) => (
            <div
              key={venture.slug}
              className="futuristic-card group relative p-4.5 sm:p-5 rounded-xl hover:shadow-glow border border-border/70 hover:border-gold/50 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      href={`/ventures/${venture.slug}`}
                      className="font-medium text-lg sm:text-[19px] text-text group-hover:text-gold transition-colors inline-flex items-center gap-1.5"
                    >
                      <span className="font-serif">{venture.name[loc]}</span>
                      <ArrowUpRight className="w-4 h-4 text-muted/40 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
                    </Link>

                    {/* Architecture tag */}
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gold/90 bg-gold/10 px-2.5 py-0.5 rounded border border-gold/25">
                      {venture.slug === "sasthosathi"
                        ? "Sovereign Patient AI"
                        : "Clinical Management OS"}
                    </span>
                  </div>

                  <p className="text-muted text-[15px] sm:text-[15.5px] leading-relaxed">
                    {venture.tagline[loc]}
                  </p>
                </div>

                <div className="shrink-0 pt-0.5">
                  <StatusDot status={venture.status} text={venture.statusText[loc]} asPill />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sovereign Architecture Telemetry Matrix */}
        <SystemStackMatrix isBn={isBn} />
      </section>

      {/* 3. OPERATING PRINCIPLES (THE FOUNDER'S PHILOSOPHY) */}
      {profile.operatingPrinciples && (
        <section className="space-y-4 pt-10 border-t border-border/70">
          <div className="flex items-center gap-2 pb-1">
            <span className="font-mono text-xs text-muted/70">02</span>
            <span className="text-border">/</span>
            <h2 className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-muted/90 font-semibold">
              {isBn ? "কাজের দর্শন ও মূলনীতি" : "Operating Principles"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
            {profile.operatingPrinciples.map((item, idx) => (
              <div
                key={idx}
                className="futuristic-card p-4 sm:p-5 rounded-xl border border-border/70 hover:border-gold/40 hover:-translate-y-0.5 transition-all duration-300 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-gold font-bold px-2.5 py-0.5 rounded bg-gold/10 border border-gold/25">
                    0{idx + 1} // {item.num}
                  </span>
                </div>
                <h3 className="font-serif font-medium text-[16.5px] text-text leading-snug">
                  {item.title[loc]}
                </h3>
                <p className="text-[14.5px] text-muted leading-relaxed">
                  {item.desc[loc]}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. FEATURED ESSAYS & ARCHITECTURE CASE STUDIES */}
      {posts && posts.length > 0 && (
        <section className="space-y-4 pt-10 border-t border-border/70">
          <div className="flex items-center justify-between pb-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted/70">03</span>
              <span className="text-border">/</span>
              <h2 className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-muted/90 font-semibold">
                {isBn ? "প্রবন্ধ ও আর্কিটেকচার বিশ্লেষণ" : "Architectural Essays & Case Studies"}
              </h2>
            </div>
            <span className="text-xs text-muted/70 font-mono">
              {posts.length} {isBn ? "টি বিশ্লেষণ" : "Case Studies"}
            </span>
          </div>

          <FeaturedEssaysSection posts={posts} isBn={isBn} />
        </section>
      )}

      {/* 4. CAREER MILESTONES & JOURNEY */}
      {timeline && timeline.length > 0 && (
        <section className="space-y-4 pt-10 border-t border-border/70">
          <div className="flex items-center justify-between pb-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted/70">04</span>
              <span className="text-border">/</span>
              <h2 className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-muted/90 font-semibold">
                {isBn ? "ক্যারিয়ার জার্নি ও মাইলফলক" : "Journey & Career Milestones"}
              </h2>
            </div>
            <span className="text-xs text-muted/70 font-mono">
              {timeline.length} {isBn ? "টি অধ্যায়" : "Key Milestones"}
            </span>
          </div>

          <TimelineSection items={timeline} isBn={isBn} />
        </section>
      )}

      {/* 5. VISUAL CHRONICLE & ACHIEVEMENTS GALLERY */}
      {galleryItems && galleryItems.length > 0 && (
        <section id="gallery" className="space-y-4 pt-10 border-t border-border/70 scroll-mt-24">
          <div className="flex items-center justify-between pb-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted/70">05</span>
              <span className="text-border">/</span>
              <h2 className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-muted/90 font-semibold">
                {isBn ? "ভিজ্যুয়াল ক্রনিকল ও অর্জন গ্যালারি" : "Visual Chronicle & Milestones"}
              </h2>
            </div>
            <span className="text-xs text-muted/70 font-mono">
              {galleryItems.length} {isBn ? "টি বিশেষ মুহূর্ত" : "Featured Moments"}
            </span>
          </div>

          <GallerySection items={galleryItems} isBn={isBn} />
        </section>
      )}

      {/* 6. CONVICTIONS & INTERESTS */}
      <section className="space-y-4 pt-10 border-t border-border/70">
        <div className="flex items-center gap-2 pb-1">
          <span className="font-mono text-xs text-muted/70">06</span>
          <span className="text-border">/</span>
          <h2 className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-muted/90 font-semibold">
            {isBn ? "দূরদর্শিতা ও আগ্রহের বিষয়" : "Convictions & Focus Areas"}
          </h2>
        </div>

        <ul className="space-y-3 text-[15.5px] sm:text-[16.5px] text-text leading-relaxed">
          {profile.interests.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="text-accent/60 select-none text-[13px] mt-1 shrink-0">✦</span>
              <div>
                <strong className="font-medium text-text">{item.lead[loc]}</strong>{" "}
                <span className="text-muted">{item.desc[loc]}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 7. PASSIONS & PERSONAL PURSUITS */}
      {profile.passions && (
        <section className="space-y-4 pt-10 border-t border-border/70">
          <div className="flex items-center justify-between pb-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-muted/70">07</span>
              <span className="text-border">/</span>
              <h2 className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-muted/90 font-semibold">
                {isBn ? "প্যাশন ও ব্যক্তিগত অনুরাগ" : "Passions & Personal Pursuits"}
              </h2>
            </div>
            <span className="text-xs text-muted/70 font-mono">
              {profile.passions.length} {isBn ? "টি অনুরাগ" : "Pursuits"}
            </span>
          </div>

          <PassionsSection
            passions={profile.passions}
            books={books}
            locale={locale}
            isBn={isBn}
          />
        </section>
      )}

      {/* 8. ALSO (INSTITUTIONAL ROLES & VENTURES) */}
      <section className="space-y-4 pt-10 border-t border-border/70">
        <div className="flex items-center gap-2 pb-1">
          <span className="font-mono text-xs text-muted/70">08</span>
          <span className="text-border">/</span>
          <h2 className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-muted/90 font-semibold">
            {isBn ? "প্রাতিষ্ঠানিক দায়িত্ব ও ভূমিকা" : "Institutional Roles"}
          </h2>
        </div>

        <div className="space-y-2 text-[15.5px]">
          {profile.also.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-2 px-3 -mx-3 rounded-lg hover:bg-surface/50 transition-colors"
            >
              <div>
                <span className="font-medium text-text">{item.name}</span>
                <span className="text-muted ml-2 text-[14.5px]">{item.desc[loc]}</span>
              </div>
              <span className="text-xs font-mono text-muted/75 shrink-0">
                {item.role[loc]}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 9. NOW */}
      <section className="space-y-4 pt-10 border-t border-border/70">
        <div className="flex items-center justify-between pb-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted/70">09</span>
            <span className="text-border">/</span>
            <h2 className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-muted/90 font-semibold">
              {isBn ? "বর্তমান রোডম্যাপ ও ব্যস্ততা" : "Active Focus"}
            </h2>
          </div>
          <span className="text-xs text-muted/75 font-mono">
            {isBn ? `আপডেট: ${profile.now.lastUpdated}` : `Updated: ${profile.now.lastUpdated}`}
          </span>
        </div>

        <ul className="space-y-3 text-[15.5px] sm:text-[16.5px] text-text leading-relaxed">
          {profile.now.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="text-gold/80 select-none text-[13px] mt-1 shrink-0">✦</span>
              <span className="text-text">{bullet[loc]}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 10. ELSEWHERE */}
      <section className="space-y-3 pt-10 border-t border-border/70">
        <div className="flex items-center gap-2 pb-1">
          <span className="font-mono text-xs text-muted/70">10</span>
          <span className="text-border">/</span>
          <h2 className="text-xs sm:text-[13px] uppercase tracking-[0.14em] text-muted/90 font-semibold">
            {isBn ? "সরাসরি যোগাযোগের মাধ্যম" : "Direct Channels"}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-border/80 text-[13px] font-medium text-muted hover:text-text hover:border-text/40 shadow-soft transition-all"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-border/80 text-[13px] font-medium text-muted hover:text-text hover:border-text/40 shadow-soft transition-all"
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-border/80 text-[13px] font-medium text-text hover:text-accent hover:border-accent shadow-soft transition-all"
          >
            <Mail className="w-4 h-4 text-muted/70" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-border/80 text-[13px] font-medium text-text hover:text-live hover:border-live shadow-soft transition-all"
          >
            <Phone className="w-4 h-4 text-live" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
