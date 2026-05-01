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
  "Growth is happening… but it feels unstable, inconsistent, or forced"
];

const plateauSigns = [
  "Staying at the same level longer than you should",
  "Working harder for results that used to feel easier",
  "Quietly lowering your standards just to keep momentum"
];

const reveals = [
  { main: "Which system is actually limiting your growth right now", sub: "(inner capacity vs external structure)" },
  { main: "The exact pattern keeping you in plateau", sub: "(not generic, specific to how you operate)" },
  { main: "What in your business is outdated and slowing your scale", sub: null },
  { main: "Where your current identity and your business model are out of sync", sub: null },
  { main: "What needs to shift to unlock your next level of growth", sub: null }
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

        <div className="absolute inset-0 pointer-events-none z-0">
          <img src={photo1} className="absolute left-0 bottom-0 w-[28%] h-full object-cover object-top opacity-25 mix-blend-multiply" alt="" />
          <img src={photo3} className="absolute right-0 bottom-0 w-[28%] h-full object-cover object-top opacity-25 mix-blend-multiply" alt="" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center mt-12">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-xs uppercase tracking-[0.25em] mb-8 font-sans text-[#550b14b0]"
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
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base md:text-lg max-w-xl mx-auto mb-12 font-light leading-relaxed text-[#111111d6] space-y-2"
          >
            <p>You're making money. You're visible. You know what to do.</p>
            <p>But something in your business is no longer built for the level you're trying to reach.</p>
          </motion.div>
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <button
              onClick={onStart}
              style={{ backgroundColor: '#931414', color: '#fff' }}
              className="rounded-none px-10 py-4 text-xs uppercase tracking-[0.25em] font-medium w-full sm:w-auto hover:opacity-90 transition-opacity duration-300 font-sans"
              data-testid="button-take-diagnostic-hero"
            >
              Begin the Diagnostic
            </button>
            <p className="text-xs text-foreground/35 mt-4 uppercase tracking-[0.2em] font-sans">
              6 questions. Clear answer.
            </p>
          </motion.div>
        </div>
      </section>
      {/* For women + callouts + misread */}
      <section className="py-24 bg-card px-6 border-t border-border">
        <div className="max-w-2xl mx-auto">

          {/* Editorial opening */}
          <p className="font-serif italic text-xl md:text-2xl text-secondary leading-relaxed text-center mb-3">
            This is for women who are already making money, already visible, already in motion…
          </p>
          <p className="text-base font-light text-foreground/60 text-center mb-10">
            …but something has started to plateau.
          </p>

          {/* Thin ornament rule */}
          <div className="flex items-center gap-4 mb-10">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs uppercase tracking-[0.25em] font-sans text-secondary/30">Things still work. But not like they used to.</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Bullet list */}
          <ul className="space-y-5 mb-12 max-w-xl mx-auto">
            {callouts.map((bullet, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="flex-shrink-0 w-1.5 h-1.5 mt-2 rounded-none" style={{ backgroundColor: '#931414', display: 'inline-block' }} />
                <span className="text-base font-light text-foreground/80 leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Pull-quote closing */}
          <div className="text-center border-t border-border pt-10">
            <p className="font-serif italic text-lg text-[#550b14] mb-4">And the most frustrating part?</p>
            <p className="text-base font-light text-foreground/80 leading-relaxed">You know what to do.</p>
            <p className="text-base font-light text-foreground/80 leading-relaxed">But you're not moving the way you used to.</p>
          </div>

        </div>
      </section>

      {/* Misread section */}
      <section className="py-24 px-6 border-t border-border text-center">
        <div className="max-w-2xl mx-auto space-y-4 text-base font-light text-foreground/70 leading-relaxed">
          <p className="text-base font-light text-foreground/80">This is where most people misread the problem.</p>
          <p>They assume it's strategy.</p>
          <p>It's not.</p>
          <p className="mt-2">At this level, scale breaks when your internal capacity and your business structure are no longer operating at the same level.</p>
          <p className="font-medium text-secondary/80">What got you here is now creating friction.</p>
        </div>
      </section>
      {/* Diagnostic reveals */}
      <section className="py-24 bg-secondary text-white px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl md:text-2xl font-serif text-white text-center mb-4">
            This Diagnostic Shows You Exactly Where That's Happening
          </h2>
          <p className="text-base font-light text-white/60 text-center mb-10">In under 3 minutes, you'll see:</p>
          <div className="space-y-0">
            {reveals.map((item, i) => (
              <div key={i} className="border-b border-white/10 py-7 flex gap-8 items-start last:border-0">
                <span className="font-serif text-2xl text-white/20 flex-shrink-0 w-8">0{i + 1}</span>
                <div>
                  <p className="text-base font-light text-white/80 leading-relaxed">{item.main}</p>
                  {item.sub && <p className="text-sm font-light text-white/50 mt-1">{item.sub}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Why This Matters + Plateau + Real Problem */}
      <section className="py-28 px-6 border-b border-border">
        <div className="max-w-2xl mx-auto">

          {/* Kicker + heading */}
          <p className="text-xs uppercase tracking-[0.25em] font-sans text-secondary/40 text-center mb-5">Recognition</p>
          <h2 className="text-2xl md:text-3xl font-serif text-secondary text-center mb-10">Why This Matters</h2>

          {/* Leading statement */}
          <p className="font-serif italic text-lg text-foreground/70 text-center mb-10 leading-relaxed">
            Because plateau doesn't look like failure. It looks like:
          </p>

          {/* List */}
          <ul className="space-y-5 mb-12 max-w-lg mx-auto">
            {plateauSigns.map((sign, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="flex-shrink-0 w-1.5 h-1.5 mt-2 rounded-none" style={{ backgroundColor: '#931414', display: 'inline-block' }} />
                <span className="text-base font-light text-foreground/80 leading-relaxed">{sign}</span>
              </li>
            ))}
          </ul>

          {/* Closing pull-quote */}
          <div className="border-t border-border pt-10 text-center space-y-1">
            <p className="font-serif italic text-lg text-secondary/80 leading-relaxed">And if you don't catch it early, it compounds.</p>
            <p className="text-base font-light text-foreground/60">Every cycle reinforces the same ceiling.</p>
          </div>

        </div>
      </section>
      {/* The Real Problem */}
      <section className="py-24 px-6 text-center bg-secondary text-white">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-8 font-sans">The Real Problem</p>
          <div className="space-y-2 text-2xl md:text-3xl font-serif text-white leading-snug">
            <p>You haven't outgrown your ambition.</p>
            <p>You've outgrown your architecture.</p>
          </div>
        </div>
      </section>
      {/* Two Systems */}
      <section className="py-28 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1 w-full md:w-auto">
            <img src={photo2} alt="Systems architecture" className="w-full h-auto shadow-xl" />
          </div>
          <div className="flex-1">
            <p className="text-xs uppercase tracking-[0.25em] mb-8 font-sans text-[#550b14b0]">The Two Systems Behind Every Scale Plateau</p>
            <div className="space-y-6 text-base font-light text-foreground/70 leading-relaxed">
              <div>
                <strong className="text-secondary font-medium text-sm uppercase tracking-wider block mb-2">Inner System</strong>
                <p>How you make decisions at higher levels.</p>
                <p>Your capacity to hold visibility, responsibility, pressure… without pulling back.</p>
                <p className="mt-2">Not what you know.</p>
                <p>How you actually move when it's time to execute.</p>
              </div>
              <div>
                <strong className="text-secondary font-medium text-sm uppercase tracking-wider block mb-2">Outer System</strong>
                <p>Your offers, positioning, pricing, and how your value is communicated.</p>
                <p className="mt-2">The structure your business is built on, and what it's actually designed to support.</p>
              </div>
              <div className="space-y-1 pt-2">
                <p className="text-secondary/80 font-medium">When one expands and the other doesn't…</p>
                <p>Growth stops feeling like momentum.</p>
                <p>And starts feeling like friction.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Diagnostic Authority */}
      <section className="py-28 px-6 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto flex flex-col-reverse md:flex-row gap-16 items-center">
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-serif text-secondary mb-6 leading-snug">
              This Is Not Coaching. Not Strategy. Not Mindset Work.
            </h2>
            <div className="space-y-3 text-base font-light text-foreground/70 leading-relaxed">
              <p className="font-medium text-secondary/90">This is a diagnostic.</p>
              <p>Built from patterns across women running multi-figure businesses who hit invisible ceilings in their growth.</p>
              <p>It doesn't give you more information.</p>
              <p>It shows you what's actually happening underneath what you already know.</p>
            </div>

            <div className="mt-10">
              <h2 className="text-xl md:text-2xl font-serif text-secondary mb-4 leading-snug">
                If You're Feeling This, Don't Ignore It
              </h2>
              <div className="space-y-3 text-base font-light text-foreground/70 leading-relaxed">
                <p>Because this stage is subtle.</p>
                <p>Nothing is "wrong" enough to force change.</p>
                <p>But everything is slightly off.</p>
                <p className="font-medium text-secondary/80">And that's exactly how women stay stuck at the same level for years.</p>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full md:w-auto">
            <img src={photo4} alt="Authority" className="w-full h-auto shadow-xl" />
          </div>
        </div>
      </section>
      {/* Final CTA */}
      <section className="py-24 px-6 text-center border-t border-border">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-secondary mb-6">Take the Diagnostic</h2>
          <div className="space-y-2 mb-8 text-base font-light text-foreground/60 leading-relaxed">
            <p>Takes 3 minutes.</p>
            <p>You'll see exactly what's capping your growth right now, and what needs to shift next.</p>
          </div>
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
