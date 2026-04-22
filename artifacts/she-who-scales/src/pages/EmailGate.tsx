import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface EmailGateProps {
  onComplete: (data: { firstName: string; email: string }) => void;
}

export default function EmailGate({ onComplete }: EmailGateProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim()) {
      setError("Please complete all fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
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
      <div className="w-full max-w-2xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-secondary mb-6"
          >
            We've Diagnosed<br/>Your System.
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl font-light text-foreground/80 leading-relaxed max-w-xl mx-auto"
          >
            Your results reveal where things are breaking, what's outdated, and what's actually holding you back — not at the surface level, but at the system level.
          </motion.p>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-background border border-border p-8 md:p-12"
        >
          <ul className="space-y-6 mb-12">
            {[
              "Identity vs. structure mismatch — where who you've become conflicts with how you're operating",
              "Hidden leaks — the patterns draining momentum you can't see from inside them",
              "Scaling friction points — what's creating drag every time you try to move to the next level"
            ].map((bullet, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="text-primary mt-1 text-xl">/</span>
                <span className="text-base font-light text-foreground/90">{bullet}</span>
              </li>
            ))}
          </ul>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="text-destructive text-sm bg-destructive/10 p-3" data-testid="error-message">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <label htmlFor="firstName" className="text-sm font-medium text-secondary uppercase tracking-widest">First Name</label>
              <Input
                id="firstName"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="rounded-none border-border focus-visible:ring-primary h-12 bg-card"
                data-testid="input-firstname"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-secondary uppercase tracking-widest">Email</label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-none border-border focus-visible:ring-primary h-12 bg-card"
                data-testid="input-email"
              />
            </div>
            
            <div className="pt-4">
              <button 
                type="submit" 
                style={{ backgroundColor: '#931414', color: '#fff' }}
                className="w-full rounded-none py-4 text-sm uppercase tracking-[0.2em] font-medium hover:opacity-90 transition-opacity duration-300"
                data-testid="button-unlock-results"
              >
                Unlock My Results
              </button>
              <p className="text-center text-sm text-foreground/50 mt-4 uppercase tracking-widest font-serif italic">
                Private results. No noise.
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
}
