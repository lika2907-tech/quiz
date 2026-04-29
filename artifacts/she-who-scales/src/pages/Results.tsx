import React from "react";
import { motion } from "framer-motion";

interface ResultsProps {
  answers: string[];
  onRetake: () => void;
}

const RESULT_CONTENT = {
  A: {
    label: "The Identity Threshold™",
    systemNote: "Inner System · Identity-Structure Lag",
    headline: "You've outgrown your architecture.",
    validation: "The growth is real. You have done the work. The evidence is in how you think, how you lead, what you know. But the structure you are operating from was designed by a version of you that no longer exists.",
    precision: "Your inner system has expanded. Your identity has moved to a new threshold. But your outer system, the offers, the positioning, the structure, the price point, was built for who you were eighteen months ago. This is not a confidence problem. This is a structural lag. You are executing with advanced capacity through an outdated architecture.",
    consequence: "Every month this gap stays open, it compounds. A launch that should convert at your actual level converts at your old level. Clients who should pay your real rate pay your old rate because your positioning is still speaking from the earlier version. Opportunities that belong to who you are now pass to someone whose structure matches their identity. This is not a season of slow growth. This is a system misalignment generating real, measurable cost.",
    microShift: "The move is not to do more. It is to rebuild the outer architecture from the identity that already exists. Not the one that built this."
  },
  B: {
    label: "The Pattern Override™",
    systemNote: "Inner System · Subconscious Execution Block",
    headline: "Your inner system is running interference.",
    validation: "The strategic clarity is not the issue. You can see exactly what needs to happen. You understand the move. You have built the plan. That is not in question.",
    precision: "What is running underneath the plan is an inner system pattern that generates interference at the moment of execution. Behavioral loops, nervous system responses, and subconscious identity programming are creating a ceiling that no strategy can break through from the outside. You keep arriving at the edge and finding a way to not fully cross it. This is not weakness. This is an unaddressed system layer.",
    consequence: "The cost of this pattern is not just the missed move. It is the cumulative cost of repetition: new plan, same result. New launch, same gap between what you know you are capable of and what actually goes out. Every cycle that repeats without addressing the layer underneath it reinforces the pattern as permanent. It is not permanent. But without intervention, it operates as if it is.",
    microShift: "The next level is not a strategy upgrade. It is a system reset, specifically in the layer that runs underneath your decisions."
  },
  C: {
    label: "The Capacity Ceiling™",
    systemNote: "Inner System · Nervous System Capacity Break",
    headline: "Your system cannot hold what is calling you.",
    validation: "The visibility is working. The market is seeing you. The offers are converting. None of that is the problem.",
    precision: "Your nervous system capacity, your operational structure, and your energetic bandwidth cannot hold the volume of what is coming in. What looks like a growth problem is a capacity problem. You are scaling on top of a system that is already operating at its limit. The result is that every push forward costs more than it should. The exhaustion is not a personal failure. It is a structural signal.",
    consequence: "If the capacity is not rebuilt before the next push, one of two things happens: the growth stalls because your system creates protective friction to prevent collapse, or the growth arrives and breaks the system holding it. Burnout is not random. It is what happens when a high-capacity woman tries to scale inside a structure that was never designed to hold her. The cost of this, uncorrected, is not just energy. It is the next level itself.",
    microShift: "Before the next scaling push, the system needs to be rebuilt to hold more. Not optimized. Rebuilt."
  },
  D: {
    label: "The Signal Gap™",
    systemNote: "Outer System · Positioning-Authority Misalignment",
    headline: "Your market is receiving an outdated signal.",
    validation: "The authority is real. The depth of your work is real. The results you create are not in question. What is in question is the signal your positioning is sending.",
    precision: "There is a gap between who you are and how you are being perceived. Your messaging was built from an earlier version of your positioning. While you have evolved significantly, the market is still receiving the older transmission. This creates a specific, costly pattern: you attract clients who are one level behind where you are actually operating. Your visibility is generating attention, just not from who you are actually building for. The offer is right. The signal is behind.",
    consequence: "The longer the message stays misaligned, the wider the gap grows between your actual authority and your market positioning. Every piece of content that goes out from the older signal reinforces the wrong perception. Every client attracted from that signal requires more explanation, more convincing, more energy to serve because they were never quite the right fit. This is not a branding problem. It is an authority transmission problem, and it has a measurable cost in conversions, client quality, and the weight of every sale.",
    microShift: "This is not a rebrand. It is a realignment. Getting your outer signal current with your actual level."
  }
};

const modules = [
  {
    name: "Aligned & Paid",
    desc: "Recalibrating how you make money so it reflects your actual standard."
  },
  {
    name: "The Audacity Code",
    desc: "The decision-making standard required to stop underplaying your capacity."
  },
  {
    name: "Unapologetic & Seen",
    desc: "Removing hesitation around being fully expressed at your level."
  },
  {
    name: "The Path to Power",
    desc: "Expanding your ability to hold visibility, responsibility, and income."
  }
];

const included = [
  "4 video modules (approximately 30 minutes each)",
  "Workbook for implementation",
  "PDF materials",
  "Additional resources"
];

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
      {/* Result Header — dark background, all text white */}
      <section className="pt-20 pb-16 px-6 bg-secondary text-white">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-white/40 mb-3 font-sans">Diagnostic Complete</p>
          <p className="text-xs uppercase tracking-[0.2em] text-white/60 mb-8 font-sans border border-white/20 inline-block px-4 py-2">
            {content.systemNote}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-4">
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

      {/* ─── BRIDGE ─── */}
      <section className="pt-28 pb-24 px-6 bg-background">
        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-10 font-light text-base text-foreground leading-loose"
          >
            {/* Group 1 */}
            <div className="space-y-3">
              <p className="text-2xl md:text-3xl font-serif text-secondary leading-snug">
                Most diagnostics end here. <span className="font-semibold">The pattern doesn't.</span>
              </p>
            </div>

            {/* Group 2 */}
            <div className="space-y-3">
              <p>You're not early.</p>
              <p><span className="font-semibold">You're operating below a level you can already see.</span></p>
              <p>You can see what needs to happen.</p>
              <p>You're just <span className="font-semibold">not consistently holding the level required to execute it.</span></p>
            </div>

            {/* Group 3 */}
            <div className="space-y-3">
              <p>You're not lacking direction.</p>
              <p><span className="font-semibold">You're not lacking strategy.</span></p>
              <p>You're not lacking awareness.</p>
              <p>The gap is in how you hold the level when it actually matters.</p>
            </div>

            {/* Group 4 */}
            <div className="space-y-3">
              <p>So you repeat the same level.</p>
              <p>With better awareness.</p>
              <p><span className="font-semibold">You stay just below the level you're capable of holding.</span></p>
            </div>

            {/* Group 5 */}
            <div className="space-y-3">
              <p>The work here is not adding anything.</p>
              <p>It's <span className="font-semibold">recalibrating the level you operate from when it matters.</span></p>
            </div>

            {/* Group 6 */}
            <div className="space-y-3">
              <p>This is where most people stay.</p>
              <p>Aware.</p>
              <p>Clear.</p>
              <p><span className="font-semibold">Still operating inside the same ceiling.</span></p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── OFFER ─── */}
      <section className="pb-20 px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="border border-border"
        >
          {/* Header */}
          <div className="bg-secondary px-12 py-20 text-white">
            <p className="text-xs uppercase tracking-[0.25em] text-white/35 mb-10 font-sans">She Who Scales™ · Self-Paced Course</p>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">The Path to Power</h2>
            <p className="text-base text-white/55 font-light leading-relaxed max-w-lg">
              A self-paced recalibration course for women operating below their actual capacity.
            </p>
          </div>

          {/* Positioning */}
          <div className="px-10 py-12 border-b border-border bg-background">
            <div className="space-y-5 max-w-xl">
              <p className="text-base font-light text-foreground leading-loose">
                This is where you recalibrate the level you operate from.
              </p>
              <p className="text-base font-light text-foreground leading-loose">Not what you know.</p>
              <p className="text-base font-light text-foreground leading-loose">Not what you plan.</p>
              <p className="text-base font-light text-foreground leading-loose">
                The standard you hold when it's time to execute.
              </p>
              <p className="text-base font-light text-foreground leading-loose">
                This is for women who are no longer building capacity, but are still operating below it.
              </p>
            </div>
          </div>

          {/* Outcomes */}
          <div className="px-10 py-12 border-b border-border">
            <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-8 font-sans">Inside this, you will see clearly</p>
            <div className="space-y-6">
              {[
                "where you are still operating below your actual level",
                "what is keeping your execution inconsistent at higher levels",
                "how to shift into a standard that holds more visibility, responsibility, and income"
              ].map((line, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <span className="text-secondary/40 font-sans text-sm mt-0.5 flex-shrink-0">·</span>
                  <p className="text-base font-light text-foreground leading-relaxed">{line}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Modules */}
          <div className="px-10 py-12 border-b border-border bg-card">
            <div className="flex items-baseline justify-between mb-10 flex-wrap gap-2">
              <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 font-sans">The modules</p>
              <p className="text-xs text-secondary/35 font-sans">4 modules · approx. 30 min each</p>
            </div>
            <div>
              {modules.map((mod, i) => (
                <div key={i} className="border-b border-border/60 py-8 last:border-0 last:pb-0 grid grid-cols-[2.5rem_1fr] gap-4 items-start">
                  <span className="font-serif text-base text-secondary/25 mt-0.5">0{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold text-secondary mb-2 tracking-wide">{mod.name}</p>
                    <p className="text-sm font-light text-foreground leading-relaxed">{mod.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pre-CTA + Price + Button — centered */}
          <div className="px-10 py-20 bg-background text-center">
            {/* Pre-CTA */}
            <div className="max-w-md mx-auto space-y-5 mb-14">
              <p className="text-base font-light text-foreground leading-loose">
                Right now, you're not lacking strategy.
              </p>
              <p className="text-base font-light text-foreground leading-loose">
                You're repeating a lower operating level with better awareness.
              </p>
              <p className="text-base font-light text-foreground leading-loose">
                You can stay here, refining and adjusting...
              </p>
              <p className="text-base font-light text-foreground leading-loose">
                or you can shift the level you operate from.
              </p>
            </div>

            {/* Price */}
            <div className="mb-10">
              <p className="text-7xl font-serif text-secondary mb-2">$44</p>
              <p className="text-sm font-light text-foreground/50 font-sans">Low-entry access to recalibration</p>
            </div>

            {/* Button */}
            <div className="flex flex-col items-center gap-5">
              <motion.a
                href="https://shewhoscales.com/the-path-to-power-course"
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: '#931414', color: '#fff' }}
                className="inline-block rounded-none px-14 py-7 text-xs uppercase tracking-[0.25em] font-medium text-center font-sans whitespace-nowrap"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                whileHover={{ scale: 1.03 }}
                data-testid="link-access-live-audit"
              >
                Step into your next operating level
              </motion.a>
              <div className="text-xs text-foreground/35 font-sans leading-relaxed space-y-1">
                <p>You don't need more information.</p>
                <p>You need a different standard.</p>
              </div>
            </div>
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
