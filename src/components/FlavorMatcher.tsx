import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Zap, X } from "lucide-react";
import { Button } from "./ui/Button";

export function FlavorMatcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<string | null>(null);

  const questions = [
    {
      question: "What's your vibe tonight?",
      options: ["High Energy", "Chill & Deep", "Wildcard"],
    },
    {
      question: "Pick a flavor profile:",
      options: ["Sweet & Sour", "Dark & Mysterious", "Electric & Citrus"],
    },
  ];

  const handleAnswer = (answer: string) => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Determine result based on random/logic
      const flavors = ["Original Blood", "Midnight Void", "Neon Shock"];
      setResult(flavors[Math.floor(Math.random() * flavors.length)]);
    }
  };

  const reset = () => {
    setStep(0);
    setResult(null);
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-brand-neon rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,51,102,0.6)] text-white hover:bg-white hover:text-brand-neon transition-colors"
      >
        <Zap className="w-8 h-8" />
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-brand-gray border border-white/10 p-8 rounded-3xl max-w-md w-full relative shadow-2xl"
            >
              <button 
                onClick={reset}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              {!result ? (
                <div className="text-center">
                  <span className="text-brand-neon font-bold tracking-widest uppercase text-sm mb-2 block">
                    Flavor Matcher
                  </span>
                  <h3 className="text-2xl font-display font-bold mb-8">
                    {questions[step].question}
                  </h3>
                  <div className="space-y-3">
                    {questions[step].options.map((opt) => (
                      <Button 
                        key={opt} 
                        variant="outline" 
                        className="w-full justify-start text-left px-6"
                        onClick={() => handleAnswer(opt)}
                      >
                        {opt}
                      </Button>
                    ))}
                  </div>
                  <div className="mt-6 flex justify-center gap-2">
                    {questions.map((_, i) => (
                      <div 
                        key={i} 
                        className={`w-2 h-2 rounded-full ${i === step ? 'bg-brand-neon' : 'bg-white/20'}`}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <span className="text-brand-neon font-bold tracking-widest uppercase text-sm mb-2 block">
                    Your Match
                  </span>
                  <h3 className="text-4xl font-display font-black uppercase text-brand-red mb-4">
                    {result}
                  </h3>
                  <p className="text-gray-300 mb-8">
                    Based on your vibe, this is your weapon of choice. Claim it now with 10% off.
                  </p>
                  <Link to="/flavors" className="w-full block mb-3" onClick={reset}>
                    <Button className="w-full">Claim & Shop Now</Button>
                  </Link>
                  <Button variant="ghost" className="w-full" onClick={reset}>
                    Maybe Later
                  </Button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
