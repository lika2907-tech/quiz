import React from "react";
import { motion } from "framer-motion";

interface ResultsProps {
  answers: string[];
  onRetake: () => void;
}

const RESULT_CONTENT = {
  A: {
    label: "The Identity Threshold™",
    systemNote: "Inner System — Identity-Structure Lag",
    headline: "You've outgrown your architecture.",
    validation: "The growth is real. You have done the work — the evidence is in how you think, how you lead, what you know. But the structure you are operating from was designed by a version of you that no longer exists.",
    precision: "Your inner system has expanded. Your identity has moved to a new threshold. But your outer system — the offers, the positioning, the structure, the price point — was built for who you were eighteen months ago. This is not a confidence problem. This is a structural lag. You are executing with advanced capacity through an outdated architecture.",
    consequence: "Every month this gap stays open, it compounds. A launch that should convert at your actual level converts at your old level. Clients who should pay your real rate pay your old rate — because your positioning is still speaking from the earlier version. Opportunities that belong to who you are now pass to someone whose structure matches their identity. This isn't a season of slow growth. This is a system misalignment generating real, measurable cost.",
    microShift: "The move is not to do more. It is to rebuild the outer architecture from the identity that already exists — not the one that built this."
  },
  B: {
    label: "The Pattern Override™",
    systemNote: "Inner System — Subconscious Execution Block",
    headline: "Your inner system is running interference.",
    validation: "The strategic clarity is not the issue. You can see exactly what needs to happen. You understand the move. You have built the plan. That is not in question.",
    precision: "What is running underneath the plan is an inner system pattern that generates interference at the moment of execution. Behavioral loops, nervous system responses, and subconscious identity programming are creating a ceiling that no strategy can break through from the outside. You keep arriving at the edge — and finding a way to not fully cross it. This is not weakness. This is an unaddressed system layer.",
    consequence: "The cost of this pattern is not just the missed move. It is the cumulative cost of repetition: new plan, same result. New launch, same gap between what you know you're capable of and what actually goes out. Every cycle that repeats without addressing the layer underneath it reinforces the pattern as permanent. It is not permanent. But without intervention, it operates as if it is.",
    microShift: "The next level is not a strategy upgrade. It is a system reset — specifically in the layer that runs underneath your decisions."
  },
  C: {
    label: "The Capacity Ceiling™",
    systemNote: "Inner System — Nervous System Capacity Break",
    headline: "Your system cannot hold what is calling you.",
    validation: "The visibility is working. The market is seeing you. The offers are converting. None of that is the problem.",
    precision: "Your nervous system capacity, your operational structure, and your energetic bandwidth cannot hold the volume of what is coming in. What looks like a growth problem is a capacity problem. You are scaling on top of a system that is already operating at its limit — and the result is that every push forward costs more than it should. The exhaustion is not a personal failure. It is a structural signal.",
    consequence: "If the capacity is not rebuilt before the next push, one of two things happens: the growth stalls because your system creates protective friction to prevent collapse — or the growth arrives and breaks the system holding it. Burnout is not random. It is what happens when a high-capacity woman tries to scale inside a structure that was never designed to hold her. The cost of this, uncorrected, is not just energy. It is the next level itself.",
    microShift: "Before the next scaling push — the system needs to be rebuilt to hold more. Not optimized. Rebuilt."
  },
  D: {
    label: "The Signal Gap™",
    systemNote: "Outer System — Positioning-Authority Misalignment",
    headline: "Your market is receiving an outdated signal.",
    validation: "The authority is real. The depth of your work is real. The results you create are not in question. What is in question is the signal your positioning is sending.",
    precision: "There is a gap between who you are and how you are being perceived. Your messaging was built from an earlier version of your positioning — and while you have evolved significantly, the market is still receiving the older transmission. This creates a specific, costly pattern: you attract clients who are one level behind where you are actually operating. Your visibility is generating attention — just not from who you are actually building for. The offer is right. The signal is behind.",
    consequence: "The longer the message stays misaligned, the wider the gap grows between your actual authority and your market positioning. Every piece of content that goes out from the older signal reinforces the wrong perception. Every client attracted from that signal requires more explanation, more convincing, more energy to serve — because they were never quite the right fit. This is not a branding problem. It is an authority transmission problem — and it has a measurable cost in conversions, client quality, and the weight of every sale.",
    microShift: "This is not a rebrand. It is a realignment — getting your outer signal current with your actual level."
  }
};

function calculateResult(answers: string[]): keyof typeof RESULT_CONTENT {
  if (answers.length === 0) return "A";
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  answers.forEach(a => { if (a in counts) counts[a as keyof typeof counts]++; });
  let maxKey = "A" as keyof typeof RESULT_CONTENT;
  let maxCount = 0;
  (["A", "B", "C", "D"] as const).forEach(key => {
    if (counts[key] > maxCount) { maxCount = counts[key]; maxKey = key; }
  });
  return maxKey;
}

export default function Results({ answers, onRetake }: ResultsProps) {
  const resultKey = calculateResult(answers);
  const content = RESULT_CONTENT[resultKey];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="pb-32"
    >
      {/* Result Header */}
      <section className="pt-20 pb-16 px-6 bg-secondary text-white">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-3 font-sans">Diagnostic Complete</p>
          <p className="text-xs uppercase tracking-[0.2em] text-white/60 mb-8 font-sans border border-white/20 inline-block px-4 py-2">
            {content.systemNote}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-4">
            {content.label}
          </h1>
          <p className="text-xl md:text-2xl font-light text-white/80 leading-relaxed mt-4">
            {content.headline}
          </p>
        </div>
      </section>

      {/* Diagnostic Body */}
      <section className="py-16 px-6 max-w-3xl mx-auto space-y-14">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-4 font-sans">What the data shows</p>
          <p className="text-lg md:text-xl font-light leading-relaxed text-foreground/80">{content.validation}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-4 font-sans">The system read</p>
          <p className="text-lg md:text-xl font-light leading-relaxed text-foreground/80">{content.precision}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-4 font-sans">The cost of leaving this unaddressed</p>
          <p className="text-lg md:text-xl font-light leading-relaxed text-foreground/80">{content.consequence}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="border-l-2 pl-8 py-2"
          style={{ borderColor: '#931414' }}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-secondary/40 mb-3 font-sans">The Architect's Note</p>
          <p className="text-xl font-serif italic text-secondary leading-relaxed">{content.microShift}</p>
        </motion.div>
      </section>

      {/* Transition */}
      <section className="py-20 px-6 bg-card border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-secondary/40 mb-8 font-sans">What comes next</p>
          <h2 className="text-3xl md:text-4xl font-serif text-secondary mb-6">Most diagnostics stop here.</h2>
          <p className="text-lg font-light text-foreground/70 leading-relaxed">
            A name for the pattern. A description of what's happening. And then — nothing changes. Because awareness without architecture is just clarity about a problem you still don't know how to solve.
          </p>
          <p className="text-lg font-light text-foreground/70 leading-relaxed mt-4">
            The System Architecture Audit™ is what happens next.
          </p>
        </div>
      </section>

      {/* Offer Block */}
      <section className="py-12 px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="border border-border"
        >
          {/* Offer Header */}
          <div className="bg-secondary px-8 py-10 text-white text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-white/50 mb-5 font-sans">Private Access — Diagnostic Clients Only</p>
            <h2 className="text-3xl md:text-4xl font-serif mb-3">System Architecture Audit™</h2>
            <p className="text-sm text-white/60 font-light tracking-wide">She Who Scales™ · Live Precision Session</p>
          </div>

          {/* Cost of Inaction */}
          <div className="px-8 py-10 border-b border-border bg-background">
            <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-6 font-sans">What staying in this pattern is actually costing</p>
            <div className="space-y-5">
              {[
                "Every launch that runs through misaligned architecture converts at a fraction of its real capacity. Not because the offer is wrong — because the structure around it is.",
                "Every client attracted from an outdated signal requires more energy to serve. They're not quite the right fit. You know it immediately. You take them anyway.",
                "Every move you delay while the inner system runs interference is compounding into a gap between what you're capable of and what your business reflects.",
                "Six months from now, operating from the same system, produces the same result — with more evidence that this is just who you are. It isn't."
              ].map((line, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <span className="text-secondary/30 font-serif text-lg mt-0.5 flex-shrink-0">—</span>
                  <p className="text-base font-light text-foreground/75 leading-relaxed">{line}</p>
                </div>
              ))}
            </div>
          </div>

          {/* What Changes */}
          <div className="px-8 py-10 border-b border-border">
            <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-6 font-sans">What the audit produces</p>
            <div className="space-y-5">
              {[
                { phase: "AWAKEN™", desc: "Live mapping of your inner system — the identity layer, the subconscious patterns, the nervous system capacity. Named precisely, not approximately." },
                { phase: "ALIGN™", desc: "Translation of that inner map into your outer system — what your positioning, your offer architecture, and your messaging need to reflect to match who you are now." },
                { phase: "AMPLIFY™", desc: "A clear distinction between what to rebuild, what to remove, and what to amplify — so the next move is designed for the version of you that exists, not the one who launched this." }
              ].map((item, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <span className="text-xs tracking-[0.15em] font-sans font-medium text-secondary/60 mt-1 flex-shrink-0 w-20">{item.phase}</span>
                  <p className="text-base font-light text-foreground/80 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-border">
              <p className="text-lg font-serif italic text-secondary text-center leading-relaxed">
                "This is not coaching. This is not consulting. This is a live precision read of your system — and a clear architecture for what needs to shift."
              </p>
            </div>
          </div>

          {/* For / Not For */}
          <div className="px-8 py-8 border-b border-border">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-4 font-sans">This is for you if</p>
                <div className="space-y-3">
                  {[
                    "You can feel the gap between what you're capable of and what your business currently reflects",
                    "You're done with awareness without architecture",
                    "You're ready for precision — not encouragement"
                  ].map((line, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span className="text-secondary/40 font-serif mt-0.5 flex-shrink-0">/</span>
                      <p className="text-sm font-light text-foreground/70 leading-relaxed">{line}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-4 font-sans">This is not for you if</p>
                <div className="space-y-3">
                  {[
                    "You're at the beginning of your business building",
                    "You're looking for motivation or general direction",
                    "You're not ready for what the system actually shows you"
                  ].map((line, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span className="text-secondary/40 font-serif mt-0.5 flex-shrink-0">/</span>
                      <p className="text-sm font-light text-foreground/70 leading-relaxed">{line}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Price + CTA */}
          <div className="px-8 py-10 text-center bg-card">
            <p className="text-xs uppercase tracking-[0.2em] text-secondary/40 mb-3 font-sans">Investment</p>
            <p className="text-sm text-foreground/50 font-light mb-1">Reserved for private clients at full rate.</p>
            <p className="text-sm text-foreground/50 font-light mb-8">Available to diagnostic participants at</p>
            <p className="text-5xl font-serif text-secondary mb-2">$333</p>
            <p className="text-xs text-foreground/40 uppercase tracking-widest mb-10 font-sans">One session. Full architecture read.</p>

            <a
              href="#"
              style={{ backgroundColor: '#931414', color: '#fff' }}
              className="inline-block w-full md:w-auto rounded-none px-12 py-5 text-xs uppercase tracking-[0.25em] font-medium text-center hover:opacity-90 transition-opacity duration-300 font-sans"
              data-testid="link-access-live-audit"
            >
              Secure Your Architecture Audit
            </a>
            <p className="text-xs text-foreground/35 mt-5 uppercase tracking-widest font-sans">
              Exclusively available post-diagnostic · Not publicly listed
            </p>
          </div>
        </motion.div>

        <div className="mt-14 text-center">
          <button
            onClick={onRetake}
            className="text-xs text-secondary/50 hover:text-secondary uppercase tracking-[0.2em] font-sans transition-colors duration-200 pb-px border-b border-transparent hover:border-secondary/30"
            data-testid="button-retake-diagnostic"
          >
            Retake the Diagnostic
          </button>
        </div>
      </section>
    </motion.div>
  );
}
