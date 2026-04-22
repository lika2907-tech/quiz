import React from "react";
import { motion } from "framer-motion";

interface ResultsProps {
  answers: string[];
  onRetake: () => void;
}

const RESULT_CONTENT = {
  A: {
    title: "Expanded Identity, Weak Structure",
    headline: "You're Not Blocked. You're Operating From an Outdated Identity.",
    validation: "You've grown — significantly. The evidence is everywhere. But the systems, offers, and positioning you're operating from were built by a version of you that no longer exists.",
    precision: "Your inner system (identity) has expanded. Your outer system (structure, messaging, offers) hasn't caught up. This gap is the friction. You're executing with advanced instincts through a framework that was built for an earlier version of you.",
    consequence: "Left unaddressed, this gap widens. The more you grow, the less your current structure can hold — and scaling will keep feeling like pushing through resistance that shouldn't be there.",
    microShift: "This isn't about building more. It's about rebuilding from the version of you that already exists — not the one that launched this."
  },
  B: {
    title: "Strong Strategy, Self-Sabotaging System",
    headline: "You're Not Blocked. You're Executing Against Yourself.",
    validation: "Your strategic clarity is real. The plans you build are sophisticated. The gap isn't knowledge — you know what to do.",
    precision: "Your inner system is generating interference. Behavioral patterns, nervous system responses, and identity-level resistance are creating a ceiling that no strategy can break through from the outside. You keep arriving at the edge — and finding a way not to cross it.",
    consequence: "Without addressing the system underneath the behavior, the pattern repeats. New plan. New launch. New reason it didn't land the way it should have.",
    microShift: "The next level isn't a strategy upgrade. It's a system reset — specifically in the layer that runs underneath your decisions."
  },
  C: {
    title: "Visible Brand, Low Capacity",
    headline: "You're Not Blocked. You're Overextended at the System Level.",
    validation: "Your visibility is working. The market is seeing you. The problem isn't reach — it's what happens when the reach arrives.",
    precision: "Your nervous system capacity, your operational structure, and your energetic bandwidth cannot hold the volume of what's coming in. What looks like a growth problem is actually a capacity problem — and scaling on top of a system that's already at its limit will break something.",
    consequence: "If the capacity doesn't expand before the growth, the growth either stalls or collapses the system holding it. One or the other.",
    microShift: "Before the next scaling push — the system needs to be rebuilt to hold more. Not optimized. Rebuilt."
  },
  D: {
    title: "Misaligned Messaging, Diluted Authority",
    headline: "You're Not Blocked. Your Message Is Behind Who You've Become.",
    validation: "You have authority. Real authority — built from real experience. The problem is that your current messaging doesn't fully express the version of you that exists now.",
    precision: "There's a gap between who you are and how you're being perceived. Your messaging was built from an earlier positioning — and while you've evolved, the market is still receiving an older signal. This dilutes your authority and attracts clients who aren't fully aligned with your actual level.",
    consequence: "The longer the message stays behind, the more the brand drifts from the actual offer. This creates a growing gap between your visibility and your conversions — and between who applies and who you actually want to work with.",
    microShift: "This isn't a rebrand. It's a realignment — getting your outer expression current with your inner authority."
  }
};

function calculateResult(answers: string[]): keyof typeof RESULT_CONTENT {
  if (answers.length === 0) return "A"; // Fallback
  
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  answers.forEach(a => {
    if (a in counts) counts[a as keyof typeof counts]++;
  });

  let maxKey = "A" as keyof typeof RESULT_CONTENT;
  let maxCount = 0;
  
  // Find max. Since we iterate A, B, C, D, ties naturally go to alphabetically first.
  (["A", "B", "C", "D"] as const).forEach(key => {
    if (counts[key] > maxCount) {
      maxCount = counts[key];
      maxKey = key;
    }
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
      className="pb-24"
    >
      {/* Results Header */}
      <section className="pt-24 pb-16 px-6 bg-secondary text-white text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-white/60 mb-6 font-serif">Diagnostic Result : Type {resultKey}</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 leading-tight">
            {content.headline}
          </h1>
        </div>
      </section>

      {/* Results Body */}
      <section className="py-20 px-6 max-w-3xl mx-auto space-y-12">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-secondary mb-4 border-b border-border pb-2">Validation</h3>
          <p className="text-lg md:text-xl font-light leading-relaxed text-foreground/80">{content.validation}</p>
        </div>
        
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-secondary mb-4 border-b border-border pb-2">Precision</h3>
          <p className="text-lg md:text-xl font-light leading-relaxed text-foreground/80">{content.precision}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-secondary mb-4 border-b border-border pb-2">Consequence</h3>
          <p className="text-lg md:text-xl font-light leading-relaxed text-foreground/80">{content.consequence}</p>
        </div>

        <div className="bg-card p-8 border-l-4 border-primary">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-secondary mb-4">The Micro-Shift</h3>
          <p className="text-xl font-serif italic text-secondary">{content.microShift}</p>
        </div>
      </section>

      {/* Transition */}
      <section className="py-24 px-6 bg-background border-t border-border text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-secondary mb-6">This Is Where Most Diagnostics Stop.</h2>
          <p className="text-lg font-light text-foreground/80 leading-relaxed">
            Most people get a label and a checklist. This goes deeper. Knowing the pattern is one layer. Mapping the exact system underneath it — with precision — is another. That's what the live audit does.
          </p>
        </div>
      </section>

      {/* Offer Block */}
      <section className="py-12 px-6 max-w-4xl mx-auto">
        <div className="bg-card border border-border shadow-xl">
          <div className="bg-secondary p-8 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-serif mb-2">The Scale Diagnostic: Live Audit</h2>
            <div className="flex flex-wrap justify-center gap-4 text-xs tracking-widest uppercase mt-6 opacity-80">
              <span>Only available after completing the diagnostic</span>
              <span>•</span>
              <span>Not publicly accessible</span>
            </div>
          </div>

          <div className="p-8 md:p-12 space-y-10">
            <p className="text-lg text-center font-light italic">
              This is not a general offer. It's only available based on your diagnostic result.
            </p>

            <div className="space-y-6 border-t border-b border-border py-8">
              <h3 className="text-lg font-medium text-secondary uppercase tracking-widest text-center mb-8">What happens in the audit:</h3>
              <ul className="space-y-4 max-w-xl mx-auto">
                <li className="flex gap-4 items-start">
                  <span className="text-primary mt-1">/</span>
                  <span className="font-light">Live mapping of <strong className="font-medium">INNER</strong> system: identity, patterns, capacity</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-primary mt-1">/</span>
                  <span className="font-light">Live mapping of <strong className="font-medium">OUTER</strong> system: messaging, offers, structure</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-primary mt-1">/</span>
                  <span className="font-light">Identification of exact misalignment, growth leaks, scaling constraints</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-primary mt-1">/</span>
                  <span className="font-light">Definition of what to rebuild, what to remove, what actually supports the next level</span>
                </li>
              </ul>
            </div>

            <div className="text-center max-w-2xl mx-auto">
              <p className="text-lg font-light leading-relaxed mb-10">
                This is a live, high-precision audit. Not coaching. Not surface advice. You will see exactly what is happening.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 text-left mb-12">
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-widest text-secondary mb-4">For:</h4>
                  <ul className="space-y-2 text-sm font-light text-foreground/80">
                    <li>• Those who feel the gap between where they are and where they're operating from</li>
                    <li>• Those ready for precision over comfort</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-widest text-secondary mb-4">Not For:</h4>
                  <ul className="space-y-2 text-sm font-light text-foreground/80">
                    <li>• Beginners</li>
                    <li>• Surface-level seekers</li>
                  </ul>
                </div>
              </div>

              <div className="text-center mb-8">
                <p className="text-sm text-foreground/60 mb-2">This audit is typically reserved for private clients.</p>
                <p className="text-lg font-medium text-secondary">For those who complete the diagnostic, it is available at $333.</p>
              </div>

              <a 
                href="#"
                style={{ backgroundColor: '#931414', color: '#fff' }}
                className="inline-block w-full md:w-auto rounded-none px-12 py-5 text-sm uppercase tracking-[0.2em] font-medium text-center hover:opacity-90 transition-opacity duration-300"
                data-testid="link-access-live-audit"
              >
                Access The Live Audit
              </a>
              <p className="text-xs text-foreground/50 mt-4 uppercase tracking-widest">Available only after completing the diagnostic</p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={onRetake}
            className="text-sm text-secondary hover:text-primary uppercase tracking-widest font-medium transition-colors border-b border-transparent hover:border-primary pb-1"
            data-testid="button-retake-diagnostic"
          >
            Retake the Diagnostic
          </button>
        </div>
      </section>
    </motion.div>
  );
}
