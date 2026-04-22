import React, { useState } from "react";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";

interface QuizProps {
  onComplete: (answers: string[]) => void;
}

const questions = [
  {
    id: 1,
    text: "When your business is working but feels off, what's usually happening?",
    options: [
      { id: "A", text: "I've grown past what I originally built this around, but I haven't updated how I show up" },
      { id: "B", text: "My strategy is solid, but I keep getting in my own way right before the breakthrough" },
      { id: "C", text: "I'm getting visible, but I'm running out of capacity to hold what's coming in" },
      { id: "D", text: "People are seeing me, but I can tell my message isn't landing with who I actually want" }
    ]
  },
  {
    id: 2,
    text: "When a launch underperforms, what's the first thing you think?",
    options: [
      { id: "A", text: "I'm not sure who I'm speaking to anymore — the offer made sense before" },
      { id: "B", text: "I know exactly what I should have done, but I held back" },
      { id: "C", text: "I didn't have the bandwidth to execute the way I planned" },
      { id: "D", text: "The offer was right, but my positioning didn't match what I've become" }
    ]
  },
  {
    id: 3,
    text: "What does resistance look like for you right before a bigger move?",
    options: [
      { id: "A", text: "I delay, because part of me doesn't fully recognize the version of me that would do this" },
      { id: "B", text: "I plan in detail, then find reasons the timing isn't right" },
      { id: "C", text: "I push through but hit a wall — physically, mentally, or both" },
      { id: "D", text: "I second-guess the message, change it, and nothing goes out" }
    ]
  },
  {
    id: 4,
    text: "When you look at your current offers, what do you notice?",
    options: [
      { id: "A", text: "They were built for a version of me that I've already outgrown" },
      { id: "B", text: "They're solid, but I'm not selling them with the confidence they deserve" },
      { id: "C", text: "I have too many — and maintaining them is draining my capacity" },
      { id: "D", text: "They're good, but they're not attracting who I actually want to work with" }
    ]
  },
  {
    id: 5,
    text: "How does your nervous system respond when you're at the edge of something bigger?",
    options: [
      { id: "A", text: "It contracts — like part of me isn't ready for the identity that comes with it" },
      { id: "B", text: "It activates sabotage — I'll find something to disrupt the momentum" },
      { id: "C", text: "It signals shutdown — I need to slow down even when the opportunity is right there" },
      { id: "D", text: "It gets loud with doubt — about how I'm being perceived, how I'm coming across" }
    ]
  },
  {
    id: 6,
    text: "What breaks down first when you try to scale?",
    options: [
      { id: "A", text: "My internal sense of who I am in this — I don't feel fully aligned with the bigger version" },
      { id: "B", text: "My ability to execute — I have the knowledge, but I block the action" },
      { id: "C", text: "My capacity — the system can't hold more without something collapsing" },
      { id: "D", text: "My message clarity — scaling exposes that my positioning was never sharp enough" }
    ]
  }
];

export default function Quiz({ onComplete }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleSelect = (optionId: string) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    const newAnswers = [...answers, optionId];
    
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setAnswers(newAnswers);
        setCurrentIndex(currentIndex + 1);
        setIsTransitioning(false);
      } else {
        onComplete(newAnswers);
      }
    }, 400); // Small delay to show selection
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;
  const currentQuestion = questions[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col bg-background"
    >
      {/* Top Bar with Progress */}
      <div className="w-full max-w-3xl mx-auto px-6 pt-12 pb-6">
        <div className="flex justify-between items-center mb-4 text-sm font-serif text-secondary uppercase tracking-widest">
          <span>Diagnostic</span>
          <span>{currentIndex + 1} / {questions.length}</span>
        </div>
        <Progress value={progress} className="h-1 bg-border" />
      </div>

      {/* Question Container */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-3xl">
          <motion.h2 
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl md:text-4xl font-serif text-secondary mb-12 leading-snug"
          >
            {currentQuestion.text}
          </motion.h2>

          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => (
              <motion.button
                key={option.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleSelect(option.id)}
                className="w-full text-left p-6 md:p-8 bg-card hover:bg-secondary/5 border border-border hover:border-secondary transition-all duration-300 group rounded-none"
                data-testid={`button-answer-${option.id}`}
              >
                <div className="flex items-start gap-4">
                  <span className="text-secondary/50 font-serif group-hover:text-secondary transition-colors">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  <span className="text-lg font-light leading-relaxed">
                    {option.text}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
