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
    num: "01",
    name: "Aligned and Paid",
    desc: "Recalibrating how you sell so it reflects your actual standard, not the one you built the business from. You stop explaining the price before anyone questions it.",
    change: "You name the number once and let it land. The over-explaining stops."
  },
  {
    num: "02",
    name: "The Audacity Code",
    desc: "The decision-making standard required to stop underplaying your capacity in your content, your conversations, and your positioning.",
    change: "The conviction you hold in private starts coming through in public at the same level."
  },
  {
    num: "03",
    name: "Unapologetic and Seen",
    desc: "Removing the hesitation around being fully expressed at your level. Not through motivation. Through a structural correction in how you are currently operating.",
    change: "Full visibility stops feeling like a risk and becomes the standard you operate from."
  },
  {
    num: "04",
    name: "The Path to Power",
    desc: "Building the capacity to hold what the first three modules unlock. Visibility, leadership, and income at a new level require a different internal architecture to sustain them.",
    change: "The ceiling does not come back. This module makes the shift permanent."
  }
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
      <section className="pt-28 pb-20 px-6 bg-background">
        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-10 font-light text-base text-foreground leading-loose"
          >
            {/* Section 1 */}
            <p className="text-2xl md:text-3xl font-serif text-secondary leading-snug">
              Most diagnostics end here. <span className="font-semibold">The pattern doesn't.</span>
            </p>

            <div className="space-y-3">
              <p>At your level, you already know what to do.</p>
              <p>You've seen the moves.</p>
              <p>You've thought through the strategy.</p>
              <p>You've mapped what needs to happen next.</p>
            </div>

            <div className="space-y-3">
              <p>But when it comes time to execute at that level, something shifts.</p>
              <p>You hesitate.</p>
              <p>You delay.</p>
              <p>You adjust it down.</p>
            </div>

            <p>Because you're <span className="font-semibold">not consistently holding the level required to execute it.</span></p>

            {/* Section 2 */}
            <div className="space-y-3">
              <p>So your business doesn't stall.</p>
              <p>It just grows slower than it should.</p>
              <p><span className="font-semibold">You stay just below the level you're capable of holding.</span></p>
            </div>

            <div className="space-y-3">
              <p>This is not a knowledge problem.</p>
              <p><span className="font-semibold">It's a standard problem.</span></p>
            </div>

            <div className="space-y-3">
              <p>And standard is not something you think your way into.</p>
              <p>It's something you recalibrate.</p>
            </div>

          </motion.div>
        </div>
      </section>
      {/* ─── OFFER ─── */}
      <section className="mt-20 pb-20 px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="border border-border"
        >
          {/* Red header — inside container */}
          <div className="px-12 py-16 text-center" style={{ backgroundColor: '#7a0c10' }}>
            <h2 className="text-2xl md:text-[2rem] font-serif font-semibold text-white leading-snug">
              The Path to Power<br />
              <span className="font-light italic">is how you <span className="font-semibold not-italic uppercase tracking-wider">stop</span> repeating it.</span>
            </h2>
            <p className="text-base md:text-lg italic text-white/80 font-light mt-4">
              A self-paced recalibration masterclass that recalibrates how you operate.
            </p>
          </div>

          {/* Positioning — gray */}
          <div className="px-10 py-12 border-b border-border bg-card">
            <div className="space-y-4 max-w-xl font-light text-base text-foreground leading-loose">
              <p>This is where you recalibrate the level you operate from.</p>
              <p>Not what you know.</p>
              <p>Not what you plan.</p>
              <p><span className="font-semibold">The standard you hold when it's time to execute.</span></p>
            </div>
          </div>

          {/* For women who — white */}
          <div className="px-10 py-12 border-b border-border" style={{ backgroundColor: '#ffffff' }}>
            <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-8 font-sans">This is for women who</p>
            <div className="space-y-4">
              {[
                "already have results",
                "already know what to do",
                "are no longer building capacity"
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <span className="text-secondary/40 font-sans text-sm flex-shrink-0 mt-1">·</span>
                  <p className="text-base font-light text-foreground leading-relaxed">{item}</p>
                </div>
              ))}
              <p className="text-base font-light text-foreground leading-loose pt-3">...but are still operating below it.</p>
            </div>
          </div>

          {/* Inside this — gray */}
          <div className="px-10 py-12 border-b border-border bg-card">
            <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-8 font-sans">Inside this, you'll see</p>
            <div className="space-y-6">
              {[
                "where you are still operating below your actual level",
                "what disrupts your execution at higher levels",
                "how to hold a standard that supports more visibility, responsibility, and income"
              ].map((line, i) => (
                <div key={i} className="flex gap-5 items-start">
                  <span className="text-secondary/40 font-sans text-sm mt-0.5 flex-shrink-0">·</span>
                  <p className="text-base font-light text-foreground leading-relaxed">{line}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Modules — white */}
          <div className="px-10 py-12 border-b border-border" style={{ backgroundColor: '#ffffff' }}>
            <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-4 font-sans">The modules</p>
            <p className="text-sm font-light text-[#111111] leading-relaxed mb-10">
              Your diagnostic has named the pattern. The Path to Power is the correction. Four modules, each targeting a specific layer of the operating system that is keeping your results below your actual capacity. You move through them in sequence. Each one builds the next.
            </p>
            <div className="space-y-0">
              {modules.map((mod, i) => (
                <div
                  key={i}
                  className="border-t border-[#c4a882]/30 py-6 pl-5 last:border-b last:border-b-[#c4a882]/30"
                  style={{ borderLeft: '2px solid #931414' }}
                >
                  <span className="text-xs font-sans text-[#c4a882] block mb-1">{mod.num}</span>
                  <p className="font-serif text-secondary text-lg mb-2">{mod.name}</p>
                  <p className="text-sm font-light text-[#111111] leading-relaxed mb-2">{mod.desc}</p>
                  <p className="text-sm font-light italic text-[#7a5230] leading-relaxed">What changes: {mod.change}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Proof */}
          <div className="px-10 py-12 border-b border-border bg-card">
            <div className="space-y-5 max-w-xl font-light text-base text-foreground leading-loose">
              <p>This work is not new.</p>
              <p>What's different is how directly it's applied.</p>
              <div className="pt-6 space-y-3">
                <p className="text-xs uppercase tracking-[0.2em] text-secondary/40 font-sans">At higher levels, this shift happens quietly</p>
                <p>Execution becomes consistent.</p>
                <p>Decisions stop looping.</p>
                <p>Standards stop dropping under pressure.</p>
              </div>
            </div>
          </div>

          {/* CTA — white */}
          <div className="px-10 py-20" style={{ backgroundColor: '#ffffff' }}>

            {/* Opening copy */}
            <div className="max-w-md mx-auto space-y-3 mb-12 font-light text-base text-[#111111] leading-loose">
              <p>This is not a course.</p>
              <p className="font-bold text-[#931513]">This is a recalibration masterclass.</p>
              <p>Your diagnostic just named the pattern. The Path to Power corrects it. The work inside is the same shift that typically happens inside higher-level advisory environments. This is that work, made accessible at a fraction of that investment.</p>
            </div>

            {/* Price */}
            <div className="flex items-baseline justify-center gap-5 mb-12">
              <p className="text-7xl font-serif text-secondary">$44</p>
              <span className="text-xl font-light text-[#c4a882] line-through font-sans">$435</span>
            </div>

            {/* Consequence block */}
            <div className="max-w-md mx-auto mb-12 pl-5 py-4 space-y-4 font-light text-base text-[#111111] leading-loose" style={{ borderLeft: '2px solid #931414' }}>
              <p>If you continue operating from your current standard, the pattern your diagnostic just named keeps running. You will see the move. You will hesitate when it matters.</p>
              <p>If you correct it, execution stabilizes. Decisions become clean. <span className="font-bold text-[#931513]">You stop negotiating with levels you have already outgrown.</span></p>
            </div>

            {/* Value table */}
            <div className="max-w-md mx-auto mb-12 border border-[#c4a882]/30">
              <div className="grid grid-cols-[1fr_auto] px-5 py-3" style={{ backgroundColor: '#550b14' }}>
                <span className="text-xs uppercase tracking-[0.2em] text-white font-sans">What is inside</span>
                <span className="text-xs uppercase tracking-[0.2em] text-white font-sans">Value</span>
              </div>
              {[
                { item: "Four masterclass modules, each approximately 30 minutes", value: "$388" },
                { item: "Workbooks and reflection PDFs for every module", value: "$47" },
                { item: "The mechanism to interrupt and permanently shift the operating pattern your diagnostic revealed", value: "Included" },
                { item: "Instant access on purchase. Move through at your own pace", value: "Included" },
              ].map((row, i) => (
                <div key={i} className="grid grid-cols-[1fr_auto] px-5 py-4 border-t border-[#c4a882]/20">
                  <span className="text-sm font-light text-[#111111] leading-relaxed pr-6">{row.item}</span>
                  <span className="text-sm font-light text-[#c4a882] text-right whitespace-nowrap">{row.value}</span>
                </div>
              ))}
              <div className="grid grid-cols-[1fr_auto] px-5 py-4 border-t border-[#c4a882]/30" style={{ backgroundColor: '#f5f0eb' }}>
                <span className="text-sm font-medium text-secondary">Total value</span>
                <span className="text-sm font-medium text-secondary text-right">$435</span>
              </div>
              <div className="grid grid-cols-[1fr_auto] px-5 py-4 border-t border-[#c4a882]/30" style={{ backgroundColor: '#f5f0eb' }}>
                <span className="text-sm font-medium text-secondary">Your investment today</span>
                <span className="text-sm font-medium text-[#931414] text-right">$44</span>
              </div>
            </div>

            {/* CTA button */}
            <div className="text-center mb-6">
              <motion.a
                href="https://systems.shewhoscales.com/payment-link/69f4d5d1b615f70a8a33b148"
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: '#931414', color: '#fff' }}
                className="block w-full rounded-none px-8 py-5 text-xs uppercase tracking-[0.25em] font-medium text-center font-sans"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                whileHover={{ scale: 1.03 }}
                data-testid="link-access-live-audit"
              >
                Enter the Path to Power · $44
              </motion.a>
              <p className="text-xs text-[#c4a882] mt-4 font-light font-sans">
                All purchases are final. For women ready to take full responsibility for how they show up.
              </p>
            </div>

            {/* She Who Scales bridge */}
            <p className="text-sm font-light italic text-[#7a5230] leading-relaxed text-center max-w-md mx-auto mt-10">
              The women who move through The Path to Power and want to do this work at its deepest level continue into She Who Scales Mastermind. When you are inside the modules, you will know if that is your next step. There is nothing to decide right now.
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
