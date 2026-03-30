import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Layers, Box, Cpu, Rocket } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Brand (2D)",
    description: "Define core visual identity. Clean, scalable, modern.",
    icon: Layers,
    color: "from-blue-500/20 to-transparent",
  },
  {
    id: "02",
    title: "System",
    description: "Translate brand into a robust design system. Typography & spacing.",
    icon: Cpu,
    color: "from-purple-500/20 to-transparent",
  },
  {
    id: "03",
    title: "3D Product",
    description: "Elevate into the third dimension. Photorealistic renders.",
    icon: Box,
    color: "from-emerald-500/20 to-transparent",
  },
  {
    id: "04",
    title: "Deployment",
    description: "Integrate into a high-performance frontend. Ready to convert.",
    icon: Rocket,
    color: "from-orange-500/20 to-transparent",
  },
];

export function Pipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  return (
    <section ref={containerRef} className="py-32 bg-[#050505] text-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-24 max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
            The Integrated Pipeline
          </h2>
          <p className="text-xl text-white/50 font-light">
            From flat pixels to spatial experiences. A single, unbroken chain of consistency.
          </p>
        </div>

        <div className="relative">
          {/* Progress Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />
          <motion.div
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white -translate-x-1/2 origin-top hidden md:block"
            style={{ scaleY: scrollYProgress }}
          />

          <div className="space-y-24 md:space-y-48">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              
              // Create specific transforms for each step based on its position
              const stepProgress = useTransform(
                scrollYProgress,
                [Math.max(0, (index - 0.5) / steps.length), (index + 0.5) / steps.length],
                [0, 1]
              );
              
              const opacity = useTransform(stepProgress, [0, 0.5, 1], [0.3, 1, 0.3]);
              const scale = useTransform(stepProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
              const xOffset = isEven ? -50 : 50;
              const x = useTransform(stepProgress, [0, 0.5, 1], [xOffset, 0, xOffset]);

              return (
                <div key={step.id} className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-0 ${isEven ? "" : "md:flex-row-reverse"}`}>
                  
                  {/* Content */}
                  <motion.div 
                    className={`w-full md:w-1/2 flex flex-col ${isEven ? "md:items-end md:text-right md:pr-16" : "md:items-start md:text-left md:pl-16"}`}
                    style={{ opacity, x }}
                  >
                    <div className="text-sm font-mono text-white/40 mb-4 tracking-widest">STEP {step.id}</div>
                    <h3 className="text-3xl md:text-4xl font-bold mb-4">{step.title}</h3>
                    <p className="text-lg text-white/50 max-w-md font-light leading-relaxed">
                      {step.description}
                    </p>
                  </motion.div>

                  {/* Center Node */}
                  <div className="absolute left-8 md:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center">
                    <motion.div 
                      className="w-16 h-16 rounded-full bg-[#0a0a0a] border border-white/20 flex items-center justify-center backdrop-blur-sm"
                      style={{ 
                        borderColor: useTransform(stepProgress, [0.4, 0.5, 0.6], ["rgba(255,255,255,0.2)", "rgba(255,255,255,1)", "rgba(255,255,255,0.2)"]),
                        scale: useTransform(stepProgress, [0.4, 0.5, 0.6], [1, 1.2, 1])
                      }}
                    >
                      <step.icon className="w-6 h-6 text-white" />
                    </motion.div>
                  </div>

                  {/* Visual Representation */}
                  <motion.div 
                    className={`w-full md:w-1/2 ${isEven ? "md:pl-16" : "md:pr-16"}`}
                    style={{ opacity, scale }}
                  >
                    <div className={`aspect-video rounded-2xl border border-white/10 bg-gradient-to-br ${step.color} p-1 overflow-hidden relative group`}>
                      <div className="absolute inset-0 bg-[#0a0a0a] m-[1px] rounded-2xl flex items-center justify-center overflow-hidden">
                        {/* Abstract visual placeholder for the step */}
                        <motion.div
                          className="w-32 h-32 border border-white/20 rounded-xl"
                          animate={{ 
                            rotate: [0, 90, 180, 270, 360],
                            borderRadius: ["20%", "50%", "20%"]
                          }}
                          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                      </div>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
