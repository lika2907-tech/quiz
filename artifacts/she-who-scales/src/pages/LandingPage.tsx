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
  "Launches that once converted now feel unpredictable",
  "The clients coming in aren't fully aligned anymore",
  "You're doing more, but it's not translating the same way",
  "Growth is happening, but it feels unstable, inconsistent, or forced"
];

const reveals = [
  "Which system is actually limiting your growth right now (inner capacity vs external structure)",
  "The exact pattern keeping you in plateau (not generic, specific to how you operate)",
  "What in your business is outdated and slowing your scale",
  "Where your current identity and your business model are out of sync",
  "What needs to shift to unlock your next level of growth"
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
            What Got You Here Is Now Slowing You Down
          </motion.h1>
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base md:text-lg text-foreground/60 max-w-xl mx-auto mb-12 font-light leading-relaxed"
          >
            You're making money. You're visible. You know what to do. But something in your business is no longer built for the level you're trying to reach.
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
          <p className="text-xs uppercase tracking-[0.25em] text-secondary/40 mb-12 font-sans text-center">This is for women who are already making money, already visible, already in motion</p>
          <ul className="space-y-7">
            {callouts.map((bullet, i) => (
              <li key={i} className="flex gap-5 items-start">
                <span className="text-secondary/25 font-sans text-xs mt-2 flex-shrink-0">·</span>
                <span className="text-base md:text-lg font-light text-foreground/80 leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm font-serif italic text-secondary/60 mt-12 text-center leading-relaxed">
            And the most frustrating part?
          </p>
          <p className="text-sm font-serif italic text-secondary/60 mt-4 text-center leading-relaxed">
            You know what to do. But you're not moving the way you used to.
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-secondary/35 mt-8 text-center font-sans">
            Nothing is wrong enough to force change. But everything is slightly off.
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
            <p className="text-xs uppercase tracking-[0.25em] text-secondary/40 mb-8 font-sans">The Two Systems Behind Every Scale Plateau</p>
            <h2 className="text-3xl md:text-4xl mb-8">You haven't outgrown your ambition. You've outgrown your architecture.</h2>
            <div className="space-y-5 text-base font-light text-foreground/70 leading-relaxed">
              <p>
                <strong className="text-secondary font-medium text-sm uppercase tracking-wider">Inner System</strong><br />
                How you make decisions at higher levels. Your capacity to hold visibility, responsibility, pressure without pulling back.<br /><br />
                Not what you know. How you actually move when it's time to execute.
              </p>
              <p>
                <strong className="text-secondary font-medium text-sm uppercase tracking-wider">Outer System</strong><br />
                Your offers, positioning, pricing, and how your value is communicated.<br /><br />
                The structure your business is built on, and what it's actually designed to support.
              </p>
              <p className="text-secondary/80 font-medium mt-6 text-base md:text-lg">
                When one expands and the other doesn't, growth stops feeling like momentum. And starts feeling like friction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What the diagnostic reveals */}
      <section className="py-24 bg-secondary text-white px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-10 font-sans text-center">This Diagnostic Shows You Exactly Where That's Happening</p>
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
            <p className="text-xs uppercase tracking-[0.25em] text-secondary/40 mb-8 font-sans">If you're feeling this, don't ignore it</p>
            <h2 className="text-3xl md:text-4xl mb-6">This is not coaching. Not strategy. Not mindset work. This is a diagnostic.</h2>
            <p className="text-base font-light text-foreground/70 leading-relaxed mb-6">
              Built from patterns across women running multi-figure businesses who hit invisible ceilings in their growth. It doesn't give you more information. It shows you what's actually happening underneath what you already know.
            </p>
            <p className="text-base font-serif italic text-secondary leading-relaxed">
              Because this stage is subtle. Nothing is wrong enough to force change.<br />But everything is slightly off.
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
          <p className="text-xs uppercase tracking-[0.25em] text-secondary/40 mb-8 font-sans">In under 3 minutes</p>
          <h2 className="text-3xl md:text-4xl mb-6">Take the Diagnostic</h2>
          <p className="text-base font-light text-foreground/60 leading-relaxed mb-12">
            Takes 3 minutes. You'll see exactly what's capping your growth right now and what needs to shift next.
          </p>
          <button
            onClick={onStart}
            style={{ backgroundColor: '#931414', color: '#fff' }}
            className="rounded-none px-12 py-4 text-xs uppercase tracking-[0.25em] font-medium w-full sm:w-auto hover:opacity-90 transition-opacity duration-300 font-sans"
            data-testid="button-take-diagnostic-footer"
          >
            Find your scaling bottleneck now
          </button>
        </div>
      </section>
    </motion.div>
  );
}
