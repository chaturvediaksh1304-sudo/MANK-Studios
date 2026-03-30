import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const cases = [
  {
    id: "01",
    client: "Fintech Startup",
    problem: "Fragmented UI, generic stock assets, low conversion.",
    solution: "Unified design system + custom 3D coin animations.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    color: "bg-blue-500/10",
  },
  {
    id: "02",
    client: "AI SaaS Platform",
    problem: "Complex product, hard to explain, boring landing page.",
    solution: "Interactive WebGL hero + simplified 2D iconography.",
    image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=2564&auto=format&fit=crop",
    color: "bg-purple-500/10",
  },
  {
    id: "03",
    client: "Hardware Startup",
    problem: "No physical product yet, needed pre-orders.",
    solution: "Photorealistic 3D renders + premium brand identity.",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2574&auto=format&fit=crop",
    color: "bg-emerald-500/10",
  },
];

export function CaseStudies() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-32 bg-[#050505] text-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              Systems in Action
            </h2>
            <p className="text-xl text-white/50 font-light">
              We don't just design screens. We build scalable visual engines.
            </p>
          </div>
          <button className="interactive mt-8 md:mt-0 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-white/50 hover:text-white transition-colors">
            View All Work <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {cases.map((item, index) => {
            const isHovered = hoveredIndex === index;
            
            return (
              <motion.div
                key={item.id}
                className="group relative rounded-3xl border border-white/10 bg-[#0a0a0a] overflow-hidden cursor-pointer interactive"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                layout
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ height: isHovered ? "400px" : "120px" }}
              >
                {/* Background Image (visible on hover) */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 0.4, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 z-0"
                    >
                      <img src={item.image} alt={item.client} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Content */}
                <div className="relative z-10 h-full p-6 md:p-8 flex flex-col justify-between">
                  {/* Header (always visible) */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-6">
                      <span className="text-sm font-mono text-white/30">{item.id}</span>
                      <h3 className="text-2xl md:text-3xl font-bold tracking-tight group-hover:text-white transition-colors">
                        {item.client}
                      </h3>
                    </div>
                    <motion.div
                      animate={{ rotate: isHovered ? 45 : 0 }}
                      className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-sm"
                    >
                      <ArrowUpRight className="w-5 h-5 text-white/70" />
                    </motion.div>
                  </div>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8"
                      >
                        <div>
                          <h4 className="text-xs font-medium uppercase tracking-widest text-white/40 mb-2">The Problem</h4>
                          <p className="text-lg text-white/80 font-light">{item.problem}</p>
                        </div>
                        <div>
                          <h4 className="text-xs font-medium uppercase tracking-widest text-white/40 mb-2">The System</h4>
                          <p className="text-lg text-white/80 font-light">{item.solution}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
