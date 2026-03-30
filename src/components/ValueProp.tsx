import { useState, useEffect } from "react";
import { motion, useAnimation, useInView } from "motion/react";
import { useRef } from "react";
import { ArrowRight, CheckCircle2, XCircle, Clock, Zap, TrendingUp } from "lucide-react";

const Counter = ({ from, to, duration = 2, inView }: { from: number; to: number; duration?: number; inView: boolean }) => {
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!inView) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * (to - from) + from));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [from, to, duration, inView]);

  return <span>{count}</span>;
};

export function ValueProp() {
  const [activeTab, setActiveTab] = useState<"agency" | "freelancer" | "mank">("mank");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const metrics = {
    agency: { time: 12, cost: 50, consistency: 90 },
    freelancer: { time: 4, cost: 10, consistency: 40 },
    mank: { time: 2, cost: 15, consistency: 99 },
  };

  return (
    <section className="py-32 bg-[#050505] text-white relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
              The Startup Visual System
            </h2>
            <p className="text-xl text-white/50 font-light">
              Stop choosing between speed, quality, and consistency.
            </p>
          </div>
          
          <div className="flex gap-2 p-1 bg-white/5 rounded-full border border-white/10 mt-8 md:mt-0">
            {(["agency", "freelancer", "mank"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`interactive px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab 
                    ? "bg-white text-black shadow-lg" 
                    : "text-white/50 hover:text-white"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Before / After Visualization */}
          <motion.div 
            className="lg:col-span-2 bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-lg font-medium text-white/80">Workflow Efficiency</h3>
              <div className="flex gap-2 items-center text-xs text-white/40">
                <span className="w-2 h-2 rounded-full bg-red-500/50" /> Messy
                <span className="w-2 h-2 rounded-full bg-green-500/50 ml-2" /> Unified
              </div>
            </div>

            <div className="h-64 flex items-center justify-center relative">
              {/* Abstract visualization of workflow */}
              <div className="absolute inset-0 flex items-center justify-between px-10">
                <motion.div 
                  className="w-1/3 h-32 rounded-xl border border-white/10 flex flex-col justify-center gap-4 p-4"
                  animate={{ 
                    borderColor: activeTab === "mank" ? "rgba(255,255,255,0.2)" : "rgba(255,0,0,0.2)",
                    backgroundColor: activeTab === "mank" ? "rgba(255,255,255,0.02)" : "rgba(255,0,0,0.02)"
                  }}
                >
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-white/40" 
                      animate={{ width: activeTab === "mank" ? "100%" : "30%" }} 
                    />
                  </div>
                  <div className="h-2 w-3/4 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-white/40" 
                      animate={{ width: activeTab === "mank" ? "100%" : "40%" }} 
                    />
                  </div>
                  <div className="h-2 w-5/6 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-white/40" 
                      animate={{ width: activeTab === "mank" ? "100%" : "20%" }} 
                    />
                  </div>
                </motion.div>

                <ArrowRight className={`w-8 h-8 ${activeTab === "mank" ? "text-white/50" : "text-white/20"}`} />

                <motion.div 
                  className="w-1/3 h-32 rounded-xl border border-white/10 flex items-center justify-center relative overflow-hidden"
                  animate={{ 
                    borderColor: activeTab === "mank" ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.1)",
                    scale: activeTab === "mank" ? 1.05 : 1
                  }}
                >
                  {activeTab === "mank" && (
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-purple-500/10 to-white/5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />
                  )}
                  <div className="text-center z-10">
                    <div className="text-2xl font-bold mb-1">
                      {activeTab === "mank" ? "Unified 3D" : "Fragmented"}
                    </div>
                    <div className="text-xs text-white/40">Output</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Metrics Column */}
          <div className="flex flex-col gap-6">
            <motion.div 
              className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 flex-1 flex flex-col justify-center"
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center gap-3 text-white/50 mb-4">
                <Clock className="w-5 h-5" />
                <span className="text-sm font-medium uppercase tracking-wider">Delivery Time</span>
              </div>
              <div className="text-5xl font-bold tracking-tighter">
                <Counter from={0} to={metrics[activeTab].time} inView={isInView} />
                <span className="text-2xl text-white/40 ml-2 font-normal">Weeks</span>
              </div>
            </motion.div>

            <motion.div 
              className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 flex-1 flex flex-col justify-center relative overflow-hidden"
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {activeTab === "mank" && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
              <div className="flex items-center gap-3 text-white/50 mb-4 relative z-10">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm font-medium uppercase tracking-wider">Consistency Score</span>
              </div>
              <div className="text-5xl font-bold tracking-tighter relative z-10">
                <Counter from={0} to={metrics[activeTab].consistency} inView={isInView} />
                <span className="text-2xl text-white/40 ml-1 font-normal">%</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
