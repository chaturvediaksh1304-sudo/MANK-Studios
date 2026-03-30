import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";

const questions = [
  {
    id: "stage",
    question: "What stage is your startup?",
    options: ["Pre-seed / Seed", "Series A+", "Bootstrapped", "Enterprise"],
  },
  {
    id: "pain",
    question: "What's your biggest visual pain point?",
    options: ["Inconsistent branding", "Slow design execution", "Need 3D product assets", "Low conversion rates"],
  },
  {
    id: "timeline",
    question: "When do you need this solved?",
    options: ["ASAP", "Within 1 month", "Next quarter", "Just exploring"],
  },
];

export function Conversion() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleOptionSelect = (option: string) => {
    setAnswers({ ...answers, [questions[currentStep].id]: option });
    
    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setTimeout(() => setIsSubmitted(true), 300);
    }
  };

  return (
    <section className="py-32 bg-[#050505] text-white relative border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Left: Copy */}
        <div className="w-full lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs font-medium text-white/80 tracking-wide uppercase">Ready to scale</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
              Stop guessing. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/80 to-white/30">
                Start building.
              </span>
            </h2>
            
            <p className="text-xl text-white/50 font-light max-w-lg mb-12">
              Book a free brand & outreach audit. We'll analyze your current visual system and show you exactly where you're losing money.
            </p>

            <div className="flex items-center gap-4 text-sm text-white/40 font-mono">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> No commitment
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> 30 min call
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> Actionable insights
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Interactive Form */}
        <div className="w-full lg:w-1/2">
          <motion.div 
            className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden min-h-[400px] flex flex-col justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Progress Bar */}
            {!isSubmitted && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-white/5">
                <motion.div 
                  className="h-full bg-white"
                  initial={{ width: "0%" }}
                  animate={{ width: `${((currentStep) / questions.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            )}

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col h-full justify-center"
                >
                  <div className="text-xs font-mono text-white/40 mb-4 tracking-widest">
                    STEP 0{currentStep + 1} / 0{questions.length}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-8">
                    {questions[currentStep].question}
                  </h3>
                  
                  <div className="flex flex-col gap-3">
                    {questions[currentStep].options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleOptionSelect(option)}
                        className="interactive w-full text-left px-6 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all group flex justify-between items-center"
                      >
                        <span className="font-medium">{option}</span>
                        <ChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center h-full"
                >
                  <div className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center mb-8">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">You're on the list.</h3>
                  <p className="text-white/50 mb-8 max-w-xs">
                    We've received your details. Our team will reach out within 24 hours to schedule your audit.
                  </p>
                  <button 
                    onClick={() => {
                      setCurrentStep(0);
                      setAnswers({});
                      setIsSubmitted(false);
                    }}
                    className="interactive px-8 py-4 bg-white text-black rounded-full font-medium tracking-wide hover:bg-white/90 transition-colors"
                  >
                    Start Over
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
