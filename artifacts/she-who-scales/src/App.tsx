import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LandingPage from "@/pages/LandingPage";
import Quiz from "@/pages/Quiz";
import EmailGate from "@/pages/EmailGate";
import Results from "@/pages/Results";
import { AnimatePresence } from "framer-motion";

const queryClient = new QueryClient();

export type ScreenState = "landing" | "quiz" | "email" | "results";

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>("landing");
  const [answers, setAnswers] = useState<string[]>([]);
  const [userData, setUserData] = useState<{ firstName: string; email: string } | null>(null);

  const handleStartQuiz = () => setCurrentScreen("quiz");
  
  const handleCompleteQuiz = (finalAnswers: string[]) => {
    setAnswers(finalAnswers);
    setCurrentScreen("email");
  };

  const handleCompleteEmail = (data: { firstName: string; email: string }) => {
    setUserData(data);
    setCurrentScreen("results");
  };

  const handleRetake = () => {
    setAnswers([]);
    setUserData(null);
    setCurrentScreen("landing");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <main className="min-h-[100dvh] w-full bg-background text-foreground selection:bg-primary selection:text-white">
          <AnimatePresence mode="wait">
            {currentScreen === "landing" && (
              <LandingPage key="landing" onStart={handleStartQuiz} />
            )}
            {currentScreen === "quiz" && (
              <Quiz key="quiz" onComplete={handleCompleteQuiz} />
            )}
            {currentScreen === "email" && (
              <EmailGate key="email" onComplete={handleCompleteEmail} answers={answers} />
            )}
            {currentScreen === "results" && (
              <Results key="results" answers={answers} onRetake={handleRetake} />
            )}
          </AnimatePresence>
        </main>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
