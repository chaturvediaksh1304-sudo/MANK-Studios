import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, Sphere, ContactShadows } from "@react-three/drei";
import { motion } from "motion/react";
import * as THREE from "three";
import { Play, Pause, RotateCcw } from "lucide-react";

function AnimatedSphere({ isPlaying, resetCount }: { isPlaying: boolean; resetCount: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);
  const timeRef = useRef(0);

  useEffect(() => {
    timeRef.current = 0;
    if (meshRef.current) {
      meshRef.current.rotation.x = 0;
      meshRef.current.rotation.y = 0;
    }
  }, [resetCount]);

  useFrame((state, delta) => {
    if (isPlaying) {
      timeRef.current += delta;
    }
    if (meshRef.current) {
      meshRef.current.rotation.x = timeRef.current * 0.2;
      meshRef.current.rotation.y = timeRef.current * 0.3;
      
      // Smoothly interpolate scale based on hover
      const targetScale = hovered ? 1.2 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <Float speed={isPlaying ? 2 : 0} rotationIntensity={isPlaying ? 1 : 0} floatIntensity={isPlaying ? 2 : 0}>
      <Sphere 
        ref={meshRef} 
        args={[1.5, 64, 64]} 
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        <MeshDistortMaterial
          color={hovered ? "#ffffff" : "#222222"}
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          metalness={0.8}
          roughness={0.2}
          distort={0.4}
          speed={isPlaying ? 2 : 0}
        />
      </Sphere>
    </Float>
  );
}

export function Hero() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [resetCount, setResetCount] = useState(0);

  return (
    <section className="relative w-full h-screen bg-[#050505] overflow-hidden flex items-center justify-center">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={2} />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#ffffff" />
          <AnimatedSphere isPlaying={isPlaying} resetCount={resetCount} />
          <Environment preset="city" />
          <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2} far={4} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium text-white/80 tracking-wide uppercase">Mank Studios</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter max-w-5xl leading-[1.1]"
        >
          Your product is strong. <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/80 to-white/30">
            Your visuals should be too.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-lg md:text-xl text-white/50 max-w-2xl font-light"
        >
          We build unified 2D + 3D design systems for startups. Faster than agencies. More consistent than freelancers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col items-center gap-4"
        >
          <button className="interactive px-10 py-5 bg-white text-black rounded-full font-semibold tracking-wide hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            Book a Free Audit
          </button>
          <span className="text-xs text-white/40 font-mono tracking-widest uppercase">No commitment required</span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-white/40">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-white"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>

      {/* Animation Controls */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 right-6 md:right-12 z-20 flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-full p-1.5"
      >
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="interactive p-2.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          title={isPlaying ? "Pause Animation" : "Play Animation"}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <div className="w-px h-4 bg-white/20" />
        <button 
          onClick={() => {
            setResetCount(c => c + 1);
            setIsPlaying(true);
          }}
          className="interactive p-2.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          title="Reset Animation"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </motion.div>
    </section>
  );
}
