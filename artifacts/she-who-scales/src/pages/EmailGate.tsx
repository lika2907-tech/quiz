import React, { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";

const RESULT_LABELS: Record<string, string> = {
  A: "The Identity Threshold™",
  B: "The Pattern Override™",
  C: "The Capacity Ceiling™",
  D: "The Signal Gap™"
};

function getResultLabel(answers: string[]): string {
  if (answers.length === 0) return RESULT_LABELS["A"];
  const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
  answers.forEach(a => { if (a in counts) counts[a]++; });
  let maxKey = "A";
  let maxCount = 0;
  (["A", "B", "C", "D"]).forEach(key => {
    if (counts[key] > maxCount) { maxCount = counts[key]; maxKey = key; }
  });
  return RESULT_LABELS[maxKey];
}

interface EmailGateProps {
  onComplete: (data: { firstName: string; email: string }) => void;
  answers: string[];
}

export default function EmailGate({ onComplete, answers }: EmailGateProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim()) {
      setError("Both fields are required.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    const result = getResultLabel(answers);
    const cleanResult = result.replace("™", "").replace(/^The /, "").trim();

    let formattedResult = "";
    switch (cleanResult) {
      case "Identity Threshold":
        formattedResult = "quiz-result-identity-threshold";
        break;
      case "Pattern Override":
        formattedResult = "quiz-result-pattern-override";
        break;
      case "Capacity Ceiling":
        formattedResult = "quiz-result-capacity-ceiling";
        break;
      case "Signal Gap":
        formattedResult = "quiz-result-signal-gap";
        break;
      default:
        formattedResult = "quiz-result-unknown";
    }

    fetch("https://services.leadconnectorhq.com/hooks/bNGSxI4UgIDk6IsrDUQR/webhook-trigger/e714bcb0-c1d6-4218-8f4e-55b4745d0b44", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: firstName, email, result: formattedResult })
    }).catch(() => {});
    onComplete({ firstName, email });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex items-center justify-center px-6 py-24 bg-card"
    >
      <div className="w-full max-w-xl">
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-center mb-14"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-secondary/40 mb-6 font-sans">Your diagnostic is ready</p>
          <h1 className="text-4xl md:text-5xl font-serif text-secondary mb-6 leading-tight">
            See exactly where your operating pattern is costing you most.
          </h1>
          <p className="text-base font-light text-[#111111] leading-relaxed max-w-md mx-auto">
            The quiz has identified your pattern. What follows is the specific read on where it lives in your business and what it is actually generating. This is not a general result. It is precise.
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="border border-border bg-background p-8 md:p-10"
        >
          <div className="space-y-4 mb-10 bg-card border border-border p-6">
            {[
              "The exact layer, inner or outer, where your constraint is operating",
              "The named pattern underneath what you have been calling a strategy problem",
              "Where the gap between your capacity and your current results is being generated",
              "The correction, and the next step if you are ready to make it permanent"
            ].map((line, i) => (
              <div key={i} className="flex gap-4 items-start">
                <span className="font-sans font-medium flex-shrink-0 mt-0.5 text-sm" style={{ color: '#931414' }}>—</span>
                <span className="text-sm font-light text-[#111111] leading-relaxed">{line}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="text-xs text-destructive bg-destructive/5 border border-destructive/20 px-4 py-3 font-sans" data-testid="error-message">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <label htmlFor="firstName" className="text-xs font-sans font-medium text-secondary/50 uppercase tracking-[0.2em]">First name</label>
              <Input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="rounded-none border-border h-12 bg-card font-light text-foreground/80 focus-visible:ring-0 focus-visible:border-secondary"
                data-testid="input-firstname"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-sans font-medium text-secondary/50 uppercase tracking-[0.2em]">Email</label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-none border-border h-12 bg-card font-light text-foreground/80 focus-visible:ring-0 focus-visible:border-secondary"
                data-testid="input-email"
              />
            </div>

            <div className="pt-3">
              <button
                type="submit"
                style={{ backgroundColor: '#931414', color: '#fff' }}
                className="w-full rounded-none py-4 text-xs uppercase tracking-[0.25em] font-medium hover:opacity-90 transition-opacity duration-300 font-sans"
                data-testid="button-unlock-results"
              >
                Reveal My Diagnostic
              </button>
              <p className="text-center text-xs text-foreground/30 mt-4 font-sans">
                Private results · No marketing noise
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
}
