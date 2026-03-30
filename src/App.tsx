import { useEffect } from "react";
import { Hero } from "./components/Hero";
import { ValueProp } from "./components/ValueProp";
import { Pipeline } from "./components/Pipeline";
import { CaseStudies } from "./components/CaseStudies";
import { FounderInsight } from "./components/FounderInsight";
import { Conversion } from "./components/Conversion";
import { CustomCursor } from "./components/CustomCursor";

export default function App() {
  useEffect(() => {
    // Smooth scroll implementation (basic)
    // For production, Lenis or Locomotive Scroll would be better
    document.documentElement.style.scrollBehavior = "smooth";
    
    // Hide default cursor
    document.body.style.cursor = "none";
    
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <main className="bg-[#050505] min-h-screen text-white font-sans selection:bg-white/20">
      <CustomCursor />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 flex justify-between items-center mix-blend-difference">
        <div className="text-xl font-bold tracking-tighter">MANK</div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#work" className="interactive hover:text-white transition-colors">Work</a>
          <a href="#system" className="interactive hover:text-white transition-colors">System</a>
          <a href="#about" className="interactive hover:text-white transition-colors">About</a>
        </div>
        <button className="interactive px-5 py-2.5 bg-white text-black rounded-full text-sm font-medium hover:bg-white/90 transition-colors">
          Book Audit
        </button>
      </nav>

      <Hero />
      <ValueProp />
      <Pipeline />
      <CaseStudies />
      <FounderInsight />
      <Conversion />
      
      {/* Footer */}
      <footer className="py-12 bg-[#050505] border-t border-white/10 text-center text-white/30 text-sm">
        <p>&copy; {new Date().getFullYear()} MANK Studios. All rights reserved.</p>
      </footer>
    </main>
  );
}
