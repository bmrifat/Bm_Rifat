"use client";

import React from "react";
import { Cpu, ShieldCheck, Activity, Layers } from "@/components/ui/Icons";

interface SystemStackMatrixProps {
  isBn?: boolean;
}

export const SystemStackMatrix: React.FC<SystemStackMatrixProps> = ({
  isBn = false,
}) => {
  const nodes = [
    {
      code: "NODE_01",
      title: isBn ? "মাল্টি-মডেল AI ক্যাসকেড" : "Multi-Model AI Cascade",
      spec: isBn ? "এআই চালিত মাল্টি-মডেল → রুল-ইঞ্জিন" : "AI-Powered Cascade → Rule Engine",
      status: "99.98% SLA",
      icon: Cpu,
    },
    {
      code: "NODE_02",
      title: isBn ? "টেন্যান্ট আইসোলেশন গার্ড" : "Tenant Isolation Engine",
      spec: isBn ? "কানেকশন-স্কোপড কোয়েরি স্যান্ডবক্স" : "Connection-Scoped Query Guard",
      status: "ZERO-LEAK",
      icon: ShieldCheck,
    },
    {
      code: "NODE_03",
      title: isBn ? "বাংলা এজ-TTS ভয়েস" : "Bengali Edge TTS Engine",
      spec: isBn ? "ডায়াগনস্টিক অডিও সিন্থেসিস" : "Low-Literacy Audio Synthesis",
      status: "<3500ms P99",
      icon: Activity,
    },
    {
      code: "NODE_04",
      title: isBn ? "সার্বভৌম প্রাইভেসি কোর" : "Sovereign Privacy Core",
      spec: isBn ? "কুকি-বিহীন ক্রিপ্টোগ্রাফিক টেলিমেট্রি" : "Cookie-Free Cryptographic Edge",
      status: "ACTIVE",
      icon: Layers,
    },
  ];

  return (
    <div className="futuristic-card rounded-2xl border border-gold/25 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/60">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-live" />
          </span>
          <span className="font-mono text-xs uppercase tracking-widest text-gold font-semibold">
            {isBn ? "[ কোর আর্কিটেকচার টেলিমেট্রি ]" : "[ CORE ARCHITECTURE TELEMETRY ]"}
          </span>
        </div>

        <span className="font-mono text-[11px] text-muted/80 bg-surface/80 px-2.5 py-0.5 rounded-full border border-border/70">
          {isBn ? "প্রোডাকশন ইনফ্রাস্ট্রাকচার" : "PRODUCTION INFRASTRUCTURE"}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {nodes.map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.code}
              className="group p-3.5 rounded-xl bg-surface/60 hover:bg-surface border border-border/70 hover:border-gold/50 transition-all duration-200 flex items-start gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-gold/10 border border-gold/25 text-gold flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-muted/75">
                    {node.code}
                  </span>
                  <span className="font-mono text-[11px] text-live font-semibold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {node.status}
                  </span>
                </div>
                <div className="font-serif font-medium text-[15.5px] text-text group-hover:text-gold transition-colors">
                  {node.title}
                </div>
                <div className="text-[13px] text-muted font-mono truncate">
                  {node.spec}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
