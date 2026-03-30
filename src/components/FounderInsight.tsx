import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Quote } from "lucide-react";

export function FounderInsight() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <section ref={containerRef} className="py-48 bg-[#050505] text-white relative overflow-hidden flex items-center justify-center">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-white/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div style={{ y, opacity }} className="max-w-4xl mx-auto flex flex-col items-center">
          <Quote className="w-12 h-12 text-white/20 mb-12" />
          
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-tight mb-12">
            "We don't fake results. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/80 to-white/30">
              We build real systems."
            </span>
          </h2>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" 
                alt="Founder" 
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <div className="text-left">
              <div className="font-medium text-white">Alex Mank</div>
              <div className="text-sm text-white/50">Founder, MANK Studios</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
