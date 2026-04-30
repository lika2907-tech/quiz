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

const callouts = [
  "Your clients are arriving, but not the ones you are actually building toward.",
  "You relaunched something that worked before. It barely moved this time.",
  "Visibility is up. The quality of what is coming in has quietly dropped.",
  "You know exactly what to do. Something runs underneath that knowledge and stops the move.",
  "The version of you that built this has already left. The structure has not caught up.",
  "Growth is happening, but it costs more than it should. Every time."
];

const reveals = [
  "Which system, inner or outer, is generating the primary constraint",
  "The specific pattern that is creating the scaling break at your current threshold",
  "What is outdated in your architecture and is actively producing drag",
  "The exact misalignment between who you are now and how your business is structured",
  "What to rebuild, what to remove, and what to amplify to move to the next level"
];

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pb-24"
    >
      {/* Hero */}
      <section className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 pt-16 pb-24 overflow-hidden">
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20">
          <img src={logoPath} alt="She Who Scales" className="h-12 w-auto object-contain" />
        </div>

        {/* Background photos */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <img src={photo1} className="absolute left-0 bottom-0 w-[28%] h-full object-cover object-top opacity-25 mix-blend-multiply" alt="" />
          <img src={photo3} className="absolute right-0 bottom-0 w-[28%] h-full object-cover object-top opacity-25 mix-blend-multiply" alt="" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center mt-12">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-xs uppercase tracking-[0.25em] text-secondary/50 mb-8 font-sans"
          >
            Inner + Outer Systems for Scale
          </motion.p>
          <motion.h1
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-secondary mb-8 leading-[1.05]"
          >
            You haven't outgrown your ambition.<br />You've outgrown your architecture.
          </motion.h1>
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base md:text-lg text-foreground/60 max-w-xl mx-auto mb-12 font-light leading-relaxed"
          >
            When the inner system and outer system fall out of alignment, scale breaks regardless of how good the strategy is.
          </motion.p>
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {/* CHANGE 1 — clarity line above button */}
            <p className="text-sm font-light text-foreground/60 mb-5 leading-relaxed">
              This shows where your business is actually breaking.
            </p>
            <button
              onClick={onStart}
              style={{ backgroundColor: '#931414', color: '#fff' }}
              className="rounded-none px-10 py-4 text-xs uppercase tracking-[0.25em] font-medium w-full sm:w-auto hover:opacity-90 transition-opacity duration-300 font-sans"
              data-testid="button-take-diagnostic-hero"
            >
              Begin the Diagnostic
            </button>
            {/* CHANGE 4 — trust line */}
            <p className="text-xs text-foreground/35 mt-4 uppercase tracking-[0.2em] font-sans">
              6 questions. Clear answer.
            </p>
            {/* CHANGE 5 — depth signal */}
            <p className="text-sm font-light text-foreground/40 mt-3 leading-relaxed">
              Most people do not see this clearly until it is shown.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Callouts */}
      <section className="py-24 bg-card px-6 border-t border-border">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-secondary/40 mb-12 font-sans text-center">If any of this is present</p>
          <ul className="space-y-7">
            {callouts.map((bullet, i) => (
              <li key={i} className="flex gap-5 items-start">
                <span className="text-secondary/25 font-sans text-xs mt-2 flex-shrink-0">·</span>
                <span className="text-base md:text-lg font-light text-foreground/80 leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
          {/* CHANGE 2 — urgency line after final symptom */}
          <p className="text-sm font-serif italic text-secondary/60 mt-12 text-center leading-relaxed">
            This is not a strategy problem. It is a systems problem and it is diagnosable.
          </p>
          <p className="text-sm font-serif italic text-secondary/60 mt-4 text-center leading-relaxed">
            This is why your growth is not holding.
          </p>
          {/* CHANGE 3 — authority signal */}
          <p className="text-xs uppercase tracking-[0.2em] text-secondary/35 mt-8 text-center font-sans">
            Used across businesses that are already scaling.
          </p>
        </div>
      </section>

      {/* Reframe */}
      <section className="py-28 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1 w-full md:w-auto">
            <img src={photo2} alt="Systems architecture" className="w-full h-auto shadow-xl" />
          </div>
          <div className="flex-1">
            <p className="text-xs uppercase tracking-[0.25em] text-secondary/40 mb-8 font-sans">The core diagnosis</p>
            <h2 className="text-3xl md:text-4xl mb-8">Scale breaks when the inner system and outer system are misaligned.</h2>
            <div className="space-y-5 text-base font-light text-foreground/70 leading-relaxed">
              <p>
                <strong className="text-secondary font-medium text-sm uppercase tracking-wider">Inner System</strong><br />
                Decision-making standard, self-concept at higher levels, capacity to hold visibility, responsibility, and pressure without pulling back.<br /><br />
                How you execute when the move is clear.
              </p>
              <p>
                <strong className="text-secondary font-medium text-sm uppercase tracking-wider">Outer System</strong><br />
                Offers, positioning, pricing, and how your value is communicated.<br /><br />
                The structure your business is built on and the level it is designed to support.
              </p>
              <p className="text-secondary/80 font-medium mt-6 text-base md:text-lg">
                When these two systems are operating at different levels, one expanded and one not, scale generates friction instead of momentum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What the diagnostic reveals */}
      <section className="py-24 bg-secondary text-white px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-10 font-sans text-center">The diagnostic identifies</p>
          <div className="space-y-0">
            {reveals.map((item, i) => (
              <div key={i} className="border-b border-white/10 py-7 flex gap-8 items-start last:border-0">
                <span className="font-serif text-2xl text-white/20 flex-shrink-0 w-8">0{i + 1}</span>
                <span className="text-base md:text-lg font-light text-white/80 leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Authority */}
      <section className="py-28 px-6">
        <div className="max-w-4xl mx-auto flex flex-col-reverse md:flex-row gap-16 items-center">
          <div className="flex-1">
            <p className="text-xs uppercase tracking-[0.25em] text-secondary/40 mb-8 font-sans">The Architect of Power</p>
            <h2 className="text-3xl md:text-4xl mb-6">Built from years of mapping what others treat as separate.</h2>
            <p className="text-base font-light text-foreground/70 leading-relaxed mb-6">
              She Who Scales was built on a single premise: that the inner system and outer system must be designed together. Not sequenced. Not treated as separate disciplines. Designed as one integrated architecture.
            </p>
            <p className="text-base font-serif italic text-secondary leading-relaxed">
              Not coaching. Not strategy. Not mindset work.<br />Architecture.
            </p>
          </div>
          <div className="flex-1 w-full md:w-auto">
            <img src={photo4} alt="Authority" className="w-full h-auto shadow-xl" />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-card px-6 text-center border-t border-border">
        <div className="max-w-xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-secondary/40 mb-8 font-sans">The cost of leaving it undiagnosed</p>
          <h2 className="text-3xl md:text-4xl mb-6">Every cycle that repeats without a system read compounds the gap.</h2>
          <p className="text-base font-light text-foreground/60 leading-relaxed mb-12">
            The diagnostic takes six questions. What it reveals changes the architecture of everything that comes after.
          </p>
          <button
            onClick={onStart}
            style={{ backgroundColor: '#931414', color: '#fff' }}
            className="rounded-none px-12 py-4 text-xs uppercase tracking-[0.25em] font-medium w-full sm:w-auto hover:opacity-90 transition-opacity duration-300 font-sans"
            data-testid="button-take-diagnostic-footer"
          >
            Begin the Diagnostic
          </button>
        </div>
      </section>
    </motion.div>
  );
}
