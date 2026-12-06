"use client";
import React, { useState } from "react";
import {
  Star,
  Quote,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  MapPin,
  Clock,
  Play,
  Award,
  BadgeCheck,
  Building2,
  Calendar
} from "lucide-react";

export default function ClientTestimonials() {
  const testimonials = [
    {
      id: "review-1",
      name: "Ramesh Krishnan",
      role: "Homeowner (G+1 Contemporary Villa)",
      location: "KK Nagar, Madurai",
      handover: "Handed over in 10 Months",
      date: "January 2025",
      sqft: "3,800 Sq.Ft",
      savings: "Zero Price Escalation",
      rating: 5,
      avatarColor: "bg-emerald-600",
      initial: "R",
      image: "/assets/video2/ezgif-frame-192.jpg",
      highlight: "3D model matched the finished residence to the finest detail",
      review:
        "ABC Builders converted our draft requirements into a stunning multi-level residence. The 3D interactive models were accurate, and the structural strength exceeds expectations. We received an itemized BOQ before digging the first pit and the final bill matched to the rupee.",
      features: ["TATA Tiscon 550D Steel", "Italian Marble Finish", "Vastu Compliant Pooja"]
    },
    {
      id: "review-2",
      name: "Senthil Kumar",
      role: "Professor & Homeowner",
      location: "Thillai Nagar, Trichy",
      handover: "Handed over in 11 Months",
      date: "November 2024",
      sqft: "4,200 Sq.Ft (G+1 Bungalow)",
      savings: "TNRERA & IS-456 Certified",
      rating: 5,
      avatarColor: "bg-amber-600",
      initial: "S",
      image: "/assets/project_villa.png",
      highlight: "Transparent billing and absolute adherence to TNRERA guidelines",
      review:
        "Extremely professional team. Their transparent billing and absolute adherence to TNRERA guidelines made the building process stress-free. The senior engineer explained every milestone clearly — from column casting to 28-day curing tests.",
      features: ["Ultratech M25 RMC", "Acoustic UPVC Glass", "Double Balcony Deck"]
    },
    {
      id: "review-3",
      name: "Arun Alagappan",
      role: "Managing Director",
      location: "Anna Nagar, Chennai",
      handover: "Handed over in 12 Months",
      date: "August 2024",
      sqft: "6,500 Sq.Ft Commercial",
      savings: "Turnkey EPC Scope",
      rating: 5,
      avatarColor: "bg-indigo-600",
      initial: "A",
      image: "/assets/project_office.png",
      highlight: "Dark-grey contemporary facade matches the exact 3D visualization",
      review:
        "The finished dark-grey contemporary facade matches the exact visualization shown to us. Clean work, prompt handovers, and premium materials. Column-free spans and glass curtain walls were executed with laser-level precision.",
      features: ["Heavy RCC Column Grids", "Fire Sprinkler Provision", "Commercial Glass Facade"]
    },
    {
      id: "review-4",
      name: "Dr. Kavitha Sundaram",
      role: "Homeowner",
      location: "RS Puram, Coimbatore",
      handover: "Handed over in 14 Months",
      date: "May 2024",
      sqft: "8,400 Sq.Ft Boutique Residences",
      savings: "Fixed-Price Contract",
      rating: 5,
      avatarColor: "bg-teal-600",
      initial: "K",
      image: "/assets/project_apartment.png",
      highlight: "Single dedicated engineering team from soil test to key handover",
      review:
        "We appreciated the clear estimate, fixed timeline, and regular progress updates. It was easy to work with a single dedicated engineering team for the entire project without having to coordinate separate contractors.",
      features: ["Saint-Gobain Acoustic Glass", "Cool-Roof Waterproofing", "Concealed MEP Conduit"]
    }
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const current = testimonials[activeIdx];

  const handleOpenLeadModal = () => {
    window.dispatchEvent(new CustomEvent("open-lead-modal"));
  };

  return (
    <section className="py-20 bg-surface-1 border-b border-border-subtle select-none relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-brand-forest/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-forest/10 border border-brand-forest/20 text-brand-forest text-xs font-bold uppercase tracking-wider mb-3">
              <BadgeCheck className="w-3.5 h-3.5 text-amber-500" />
              <span>Verified Homeowner & Commercial Reviews</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary">
              Real Clients. Real Timelines. Zero Escalation.
            </h2>
            <p className="font-ui text-xs sm:text-sm text-text-secondary mt-2 max-w-xl">
              Hear directly from Madurai property owners, doctors, and commercial heads who built their landmark properties with ABC Builders.
            </p>
          </div>

          {/* Google Review Badge & Nav Arrows */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 bg-surface-0 border border-border-medium px-4 py-2 rounded-2xl shadow-xs">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <div className="text-left font-mono text-xs">
                <strong className="text-text-primary font-bold">4.9 / 5.0</strong>
                <span className="text-text-tertiary block text-[10px]">Over 250+ Projects Handed Over</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                className="w-10 h-10 rounded-xl bg-surface-0 border border-border-medium flex items-center justify-center text-text-primary hover:bg-brand-forest hover:text-white transition-colors cursor-pointer shadow-xs"
                title="Previous Review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                className="w-10 h-10 rounded-xl bg-surface-0 border border-border-medium flex items-center justify-center text-text-primary hover:bg-brand-forest hover:text-white transition-colors cursor-pointer shadow-xs"
                title="Next Review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Testimonial Card */}
        <div className="bg-surface-0 border border-border-medium rounded-3xl p-6 sm:p-10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Client Story & Review (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Star rating & verified badge */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                  <span className="ml-1.5 font-mono text-xs font-bold text-text-primary">
                    5.0 Verified Handover
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{current.savings}</span>
                </div>
              </div>

              {/* Review highlight quote */}
              <h3 className="font-display text-lg sm:text-xl md:text-2xl font-bold text-text-primary tracking-tight mb-3">
                "{current.highlight}"
              </h3>

              {/* Review text */}
              <p className="font-ui text-sm sm:text-base text-text-secondary leading-relaxed mb-6">
                {current.review}
              </p>

              {/* Specs tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {current.features.map((feat, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-xs px-3 py-1 rounded-lg bg-surface-2 text-text-primary border border-border-subtle flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3 h-3 text-brand-forest" />
                    <span>{feat}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Client Bio Footer */}
            <div className="flex items-center justify-between gap-4 pt-4 border-t border-border-subtle">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full ${current.avatarColor} text-white font-display text-lg font-bold flex items-center justify-center shadow-md`}>
                  {current.initial}
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-text-primary">
                    {current.name}
                  </h4>
                  <div className="flex items-center gap-2 text-xs font-ui text-text-tertiary">
                    <span>{current.role}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5 text-brand-forest font-medium">
                      <MapPin className="w-3 h-3" />
                      {current.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right hidden sm:block">
                <span className="font-mono text-xs font-bold text-amber-600 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-lg flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{current.handover}</span>
                </span>
                <span className="text-[10px] font-mono text-text-tertiary block mt-1">{current.date}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Actual Project Visual & Handover Badge (5 cols) */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-[1/1] border border-border-medium shadow-md group">
            <img
              src={current.image}
              alt={current.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
            
            <div className="absolute top-4 left-4 z-10">
              <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-white font-mono text-[11px] font-bold border border-white/20">
                {current.sqft} Built-up
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
              <div className="flex items-center gap-1.5 text-amber-400 font-mono text-xs font-bold uppercase mb-1">
                <Building2 className="w-3.5 h-3.5" />
                <span>Verified Handover Location</span>
              </div>
              <div className="font-display text-sm sm:text-base font-bold text-white">
                {current.location}
              </div>
              <div className="font-mono text-xs text-brand-leaf-light mt-0.5">
                {current.handover} · 100% On-Time
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Social Proof Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { stat: "250+", label: "Civil Projects Handed Over", sub: "Across Madurai & South TN" },
            { stat: "0%", label: "Budget Escalation Rate", sub: "Guaranteed in Legal Contract" },
            { stat: "150 Days", label: "Average Villa Turnkey Delivery", sub: "Milestone-Tracked Gantt" },
            { stat: "100%", label: "Vastu & Structural IS-456", sub: "Earthquake Zone-III Certified" }
          ].map((item, i) => (
            <div key={i} className="bg-surface-0 border border-border-subtle p-4 rounded-2xl text-center shadow-xs">
              <div className="font-display text-2xl sm:text-3xl font-bold text-brand-forest">
                {item.stat}
              </div>
              <div className="font-ui text-xs font-bold text-text-primary mt-1">
                {item.label}
              </div>
              <div className="font-mono text-[10px] text-text-tertiary mt-0.5">
                {item.sub}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
