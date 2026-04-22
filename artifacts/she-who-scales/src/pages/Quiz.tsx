import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";

interface QuizProps {
  onComplete: (answers: string[]) => void;
}

const questions = [
  {
    id: 1,
    text: "A client inquiry arrives at the exact level you've been wanting to attract. What happens inside first?",
    options: [
      { id: "A", text: "A quiet voice surfaces: I'm not sure I'm actually ready to deliver at that level. The opportunity feels slightly out of reach — not because of skill, but because of something I can't name." },
      { id: "B", text: "Immediate excitement — then an equally fast counter-move. A reason it won't work. A reason the timing is off. The opportunity gets complicated before it gets accepted." },
      { id: "C", text: "I want it. But I feel the weight of it before it even begins. Somewhere underneath the yes is the awareness that I don't know how I'd hold more right now." },
      { id: "D", text: "I second-guess the rate. The positioning. Whether this person is who I actually want. I'm not sure the way I've described my work is aligned with what I'm capable of now." }
    ]
  },
  {
    id: 2,
    text: "Your last launch or high-visibility moment — what's the most honest read of what happened?",
    options: [
      { id: "A", text: "It worked — in the way things from two years ago work. But the offer, the framing, the price point felt like showing up as a version of me that has already quietly left the building." },
      { id: "B", text: "I knew exactly what I wanted to do. I had the plan. I executed a version of it — a smaller version. The full move never happened." },
      { id: "C", text: "I got through it. But the cost of getting through it was the problem. I ended it depleted in a way that makes me not want to do it again at that volume." },
      { id: "D", text: "The response was fine. But not from the people I want. The message is landing, just not with who I'm actually building toward. There's a gap between my positioning and my actual level." }
    ]
  },
  {
    id: 3,
    text: "Twenty-four hours before something that requires you to be fully visible — a high-ticket call, a launch, going live — what does your system do?",
    options: [
      { id: "A", text: "Physical contraction. A pulling inward that doesn't match what I want consciously. Like part of me is not willing to fully occupy the space the move requires." },
      { id: "B", text: "Over-preparation. Obsessive refinement. I add detail, rewrite the plan, adjust the approach — as if perfecting the execution will bypass whatever is underneath it." },
      { id: "C", text: "Exhaustion arrives before the event does. My system begins shutting down before I even begin. I have to push through a depletion that shouldn't be there." },
      { id: "D", text: "The loudest noise is about perception. How I'll come across. Whether the framing is right. Whether they'll see what I'm actually worth. The doubt is always about signal." }
    ]
  },
  {
    id: 4,
    text: "Look at your current offer suite with full honesty. What's the most accurate statement?",
    options: [
      { id: "A", text: "These were built by a version of me I've already moved past. The architecture of the offer reflects who I was when I built it — not who I am now or what I can actually hold." },
      { id: "B", text: "The offers are solid. The problem is the version of me presenting them. I'm not selling with the full weight of what I know they're worth — and I'm aware of it." },
      { id: "C", text: "There's too much. What felt like range now reads as dilution. The volume of what I'm maintaining is part of what's draining my capacity to grow any of it." },
      { id: "D", text: "The transformation is real. But the language I'm using to describe it is operating from an earlier positioning — and it's attracting people who are not quite at the level I'm building for." }
    ]
  },
  {
    id: 5,
    text: "The most recent time you were on the edge of a significant move — raising your rate, changing your offer, committing to a bigger platform. What actually stopped it?",
    options: [
      { id: "A", text: "An internal signal I couldn't logic past. Not fear exactly — more like a self-concept that didn't yet recognize the version of me who would make that move without negotiating first." },
      { id: "B", text: "I had clarity. I had a plan. Then I found a reason the moment wasn't right. The move got delayed — not by circumstance, but by something I designed without realizing I was doing it." },
      { id: "C", text: "My system wasn't ready even if my mind was. The body-level resistance — fatigue, anxiety, the sense of already being at capacity — made the move feel irresponsible rather than inevitable." },
      { id: "D", text: "The positioning wasn't clear enough in my own mind. I kept reworking the framing, the copy, the way I was describing it. Nothing felt precise enough to go. So I didn't." }
    ]
  },
  {
    id: 6,
    text: "The version of you already operating at the next level — what does she have that you don't yet?",
    options: [
      { id: "A", text: "A different identity at her core. She doesn't carry the self-concept that built the current architecture. She leads from a version of herself that has been fully recoded, not gradually convinced." },
      { id: "B", text: "Full permission to act without the internal negotiation. She moves from decision to execution without the gap. There's no version of her that holds the move back from the move." },
      { id: "C", text: "A system — inner and outer — that was built to hold more without breaking to get there. She's not forcing capacity. She's operating inside it." },
      { id: "D", text: "Absolute precision in how she positions herself. The right people recognize her immediately. She never second-guesses who she's speaking to — because the signal is exact." }
    ]
  }
];

export default function Quiz({ onComplete }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleSelect = (optionId: string) => {
    if (isTransitioning) return;
    setSelected(optionId);
    setIsTransitioning(true);
    const newAnswers = [...answers, optionId];

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setAnswers(newAnswers);
        setCurrentIndex(currentIndex + 1);
        setSelected(null);
        setIsTransitioning(false);
      } else {
        onComplete(newAnswers);
      }
    }, 450);
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;
  const currentQuestion = questions[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col bg-background"
    >
      <div className="w-full px-6 pt-10 pb-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs uppercase tracking-[0.2em] text-secondary/60 font-sans">System Diagnostic</span>
            <span className="text-xs uppercase tracking-[0.2em] text-secondary/60 font-sans">{currentIndex + 1} / {questions.length}</span>
          </div>
          <div className="w-full h-[1px] bg-border relative">
            <motion.div
              className="absolute top-0 left-0 h-full"
              style={{ backgroundColor: '#931414' }}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-start justify-center px-6 py-10">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-secondary/50 mb-6 font-sans">Question {currentIndex + 1}</p>
              <h2 className="text-2xl md:text-3xl font-serif text-secondary mb-10 leading-snug">
                {currentQuestion.text}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <motion.button
                    key={option.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.07 }}
                    onClick={() => handleSelect(option.id)}
                    disabled={isTransitioning}
                    className={`w-full text-left px-6 py-5 border transition-all duration-200 group rounded-none ${
                      selected === option.id
                        ? "border-secondary bg-secondary/5"
                        : "border-border bg-card hover:border-secondary/40 hover:bg-secondary/[0.03]"
                    }`}
                    data-testid={`button-answer-${option.id}`}
                  >
                    <div className="flex items-start gap-5">
                      <span className={`text-xs font-sans tracking-widest mt-1 flex-shrink-0 transition-colors ${selected === option.id ? "text-secondary" : "text-secondary/30 group-hover:text-secondary/60"}`}>
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="text-sm md:text-base font-light leading-relaxed text-foreground/80">
                        {option.text}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
