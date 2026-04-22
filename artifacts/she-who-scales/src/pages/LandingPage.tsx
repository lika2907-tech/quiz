import React from "react";
import { motion } from "framer-motion";
import logoPath from "@assets/Monogram_Luxury_Logo__1776882122273.png";
import photo1 from "@assets/Screenshot_2026-04-21_at_12.34.38_PM_1776882088802.png";
import photo2 from "@assets/Screenshot_2026-04-21_at_12.33.42_PM_1776882093701.png";
import photo3 from "@assets/Screenshot_2026-04-21_at_12.34.31_PM_1776882099603.png";
import photo4 from "@assets/Screenshot_2026-04-21_at_12.33.56_PM_1776882103520.png";

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pb-24"
    >
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 pt-12 pb-24 overflow-hidden">
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-full max-w-7xl px-6 flex justify-center z-20">
          <img src={logoPath} alt="She Who Scales" className="h-12 w-auto object-contain" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center mt-16 md:mt-24">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-secondary mb-6 leading-[1.1]"
          >
            You're Not Stuck.<br/>Your System Is Outdated.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed"
          >
            Your business is working. Something still feels off. That's not a mindset problem — that's a system problem.
          </motion.p>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <button 
              onClick={onStart}
              style={{ backgroundColor: '#931414', color: '#fff' }}
              className="rounded-none px-10 py-5 text-sm md:text-base uppercase tracking-[0.2em] transition-colors duration-300 font-medium w-full sm:w-auto hover:opacity-90"
              data-testid="button-take-diagnostic-hero"
            >
              Take the Diagnostic
            </button>
          </motion.div>
        </div>

        {/* Decorative images for hero */}
        <div className="absolute inset-0 pointer-events-none opacity-20 md:opacity-40 z-0">
          <img src={photo1} className="absolute -left-20 top-20 w-72 h-auto object-cover opacity-50 mix-blend-multiply" alt="" />
          <img src={photo3} className="absolute -right-20 top-40 w-80 h-auto object-cover opacity-50 mix-blend-multiply" alt="" />
        </div>
      </section>

      {/* Section 2 — Micro-Specific Callouts */}
      <section className="py-24 bg-card px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-12 text-center">If any of this is familiar...</h2>
          <ul className="space-y-6">
            {[
              "Your clients are coming in, but they're not fully aligned with where you're headed",
              "You launched something that worked before — now it barely converts",
              "Visibility is up, but the quality of attention has dropped",
              "You keep starting things you don't finish because none of it feels right anymore",
              "You know what to do, but something internal stops you right before you execute",
              "The version of you that built this is no longer the version running it"
            ].map((bullet, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="text-primary mt-1 text-xl">/</span>
                <span className="text-lg md:text-xl font-light text-foreground/90">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 3 — Reframe */}
      <section className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl mb-6">This Isn't a Strategy Problem.</h2>
            <p className="text-lg text-foreground/80 leading-relaxed font-light">
              It's an <strong className="text-secondary font-medium">INNER vs. OUTER SYSTEM</strong> misalignment. Your identity, nervous system capacity, and behavioral patterns (inner) are operating on an old version. Your messaging, offers, and structure (outer) are built for a version of you that no longer exists.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed font-light mt-4">
              When these two systems are out of sync — scale breaks.
            </p>
          </div>
          <div className="flex-1 w-full">
            <img src={photo2} alt="Systems architecture" className="w-full h-auto shadow-xl" />
          </div>
        </div>
      </section>

      {/* Section 4 — What The Quiz Reveals */}
      <section className="py-24 bg-secondary text-secondary-foreground px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-12 text-center text-white">The Diagnostic Reveals:</h2>
          <div className="space-y-8">
            {[
              "Where in your system the scale break is happening",
              "Which patterns are outdated and actively creating drag",
              "The hidden bottlenecks that look like strategy problems",
              "The exact misalignment points between your inner and outer system",
              "What needs to be rebuilt vs. what needs to be removed"
            ].map((item, i) => (
              <div key={i} className="border-b border-white/20 pb-6 last:border-0 flex gap-6 items-center">
                <span className="font-serif text-3xl opacity-50">0{i+1}</span>
                <span className="text-lg md:text-xl font-light">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — Authority */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto flex flex-col-reverse md:flex-row gap-12 items-center">
          <div className="flex-1 w-full relative">
            <img src={photo4} alt="Authority" className="w-full h-auto shadow-xl" />
          </div>
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl mb-6">Built by a Systems Architect.</h2>
            <p className="text-lg text-foreground/80 leading-relaxed font-light">
              This diagnostic was built from years of mapping the inner and outer systems of women operating at the edge of their next level. 
            </p>
            <p className="text-xl text-secondary mt-6 font-serif italic">
              Not coaching. Not strategy. Architecture.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6 — Final CTA */}
      <section className="py-24 bg-card px-6 text-center border-t border-border">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-10">If this isn't diagnosed, scaling keeps breaking.</h2>
          <button 
            onClick={onStart}
            style={{ backgroundColor: '#931414', color: '#fff' }}
            className="rounded-none px-12 py-5 text-sm md:text-base uppercase tracking-[0.2em] font-medium w-full sm:w-auto hover:opacity-90 transition-opacity duration-300"
            data-testid="button-take-diagnostic-footer"
          >
            Take the Diagnostic
          </button>
        </div>
      </section>
    </motion.div>
  );
}
