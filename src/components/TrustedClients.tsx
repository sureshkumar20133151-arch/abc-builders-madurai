"use client";
import React from "react";
import { Building2, ShieldCheck, Award, CheckCircle2, Layers, Compass } from "lucide-react";

export default function TrustedClients() {
  const materialPartners = [
    {
      name: "TATA Tiscon",
      category: "Fe550D TMT Steel",
      badge: "Primary Structural Steel"
    },
    {
      name: "UltraTech Cement",
      category: "M25 / M30 Grade RMC",
      badge: "Certified Concrete"
    },
    {
      name: "Saint-Gobain",
      category: "Acoustic & Solar Glass",
      badge: "35dB Thermal Glazing"
    },
    {
      name: "Kohler & Jaquar",
      category: "Sanitary & Bathware",
      badge: "10-Year Warranty"
    },
    {
      name: "Asian Paints Royale",
      category: "Weatherproof Exterior",
      badge: "UV Shield Coating"
    },
    {
      name: "Legrand & Finolex",
      category: "Fire-Retardant MEP",
      badge: "IS-Certified Wiring"
    },
    {
      name: "Burma Teak & UPVC",
      category: "Doors & Fenestration",
      badge: "Termite & Weather Proof"
    }
  ];

  const certifications = [
    { label: "IS-456:2000 Structural Code" },
    { label: "TNRERA Guidelines" },
    { label: "100% Vastu Shastra" },
    { label: "10-Year Structural Warranty" }
  ];

  return (
    <section className="py-20 bg-surface-0 border-b border-border-subtle select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-forest/10 border border-brand-forest/20 text-brand-forest text-xs font-bold uppercase tracking-wider mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>Certified Material & Engineering Standards</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-text-primary">
            Built Only With Tier-1 Brands
          </h2>
          <p className="font-ui text-xs sm:text-sm text-text-secondary mt-2">
            Every ABC Builders project uses laboratory-tested raw materials and certified engineering partners with zero compromises.
          </p>
        </div>

        {/* Material Partners Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {materialPartners.map((m, idx) => (
            <div
              key={idx}
              className="group bg-surface-1 hover:bg-surface-0 border border-border-medium hover:border-brand-forest/40 rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-lg min-h-[140px]"
            >
              <div className="w-10 h-10 rounded-xl bg-brand-forest/10 text-brand-forest flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                {idx % 2 === 0 ? <Layers className="w-5 h-5" /> : <Award className="w-5 h-5" />}
              </div>
              <h4 className="font-display text-sm sm:text-base font-bold text-text-primary">
                {m.name}
              </h4>
              <span className="font-mono text-[10px] text-brand-forest tracking-wider uppercase mt-1">
                {m.category}
              </span>
              <span className="font-ui text-[10px] text-text-tertiary mt-1">
                {m.badge}
              </span>
            </div>
          ))}

          {/* Turnkey Stats Tile */}
          <div className="bg-brand-forest/5 border border-brand-forest/20 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
            <span className="font-display text-3xl font-bold text-brand-forest mb-1">
              250+
            </span>
            <span className="font-ui text-xs font-bold text-text-primary uppercase tracking-wider">
              Homes & Landmarks
            </span>
            <span className="font-mono text-[10px] text-text-secondary mt-1">
              Madurai & Tamil Nadu
            </span>
          </div>
        </div>

        {/* Certifications Sub-Bar */}
        <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-text-secondary">
            <ShieldCheck className="w-4 h-4 text-brand-forest" />
            <span>Engineering & Compliance Standards:</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {certifications.map((c, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs font-ui font-medium text-text-secondary">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-forest" />
                <span>{c.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
