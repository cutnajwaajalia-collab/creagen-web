import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Search, Cpu, GitMerge, ArrowRight, Sparkles } from 'lucide-react';

// --- STYLE CONFIGURATION ---
const gridStyle = {
  backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
  backgroundSize: '40px 40px',
  opacity: 0.03,
};

// --- KOMPONEN HYBRID SPAN (TOMBOL POP-UP) ---
const HybridSpan = ({ children, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span 
      className="relative inline-block cursor-pointer group z-50" // z-50 biar di atas layer lain
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick} // <--- KLIK DISINI MEMICU MODAL
    >
      {/* Teks Utama (Hybrid Intelligence) */}
      <span className={`
        transition-all duration-500 border-b-2 border-transparent group-hover:border-blue-500 pb-1
        ${isHovered 
          ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 font-bold drop-shadow-[0_0_20px_rgba(59,130,246,0.6)]" 
          : "text-white/40 font-normal"
        }
      `}>
        {children}
      </span>

      {/* Pop-up Bubble (CTA) */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.9 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 z-50 w-max pointer-events-none md:pointer-events-auto"
          >
            {/* Isi Bubble */}
            <div className="flex items-center gap-3 bg-[#0A0A0A] border border-blue-500 rounded-full px-5 py-3 shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:bg-blue-900/20 transition-colors">
              <Sparkles size={16} className="text-blue-400 animate-pulse" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-white">
                START YOUR VISION
              </span>
              <ArrowRight size={14} className="text-blue-400 group-hover:translate-x-1 transition-transform" />
            </div>

            {/* Segitiga Bawah */}
            <div className="w-3 h-3 bg-[#0A0A0A] border-r border-b border-blue-500 absolute left-1/2 -translate-x-1/2 -bottom-1.5 rotate-45"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
};

// --- DATA PROCESS ---
const steps = [
  {
    number: "01",
    title: "Neural Discovery",
    desc: "We don't just take briefs; we download your vision. We use data-mining to understand your market gap before writing a single line of code.",
    icon: Search,
    color: "text-blue-400"
  },
  {
    number: "02",
    title: "AI-Augmented Architecture",
    desc: "Traditional planning takes weeks. We iterate architectures in days using AI modeling to predict scalability bottlenecks early.",
    icon: Cpu,
    color: "text-purple-400"
  },
  {
    number: "03",
    title: "High-Velocity Sprint",
    desc: "Our engineers are pilots, not just typists. Leveraging Copilot & custom LLMs, we ship production-grade code 3x faster than traditional agencies.",
    icon: Zap,
    color: "text-yellow-400"
  },
  {
    number: "04",
    title: "Deployment & Evolution",
    desc: "Launch is just Day 1. We set up automated pipelines (CI/CD) that allow your product to evolve organically based on real user data.",
    icon: GitMerge,
    color: "text-green-400"
  }
];

// --- KOMPONEN UTAMA ---
export default function MethodSection({ onOpenModal }) { 
  return (
    // DI SINI: py-32 diubah jadi py-16 md:py-20
    <section className="relative z-10 py-16 md:py-20 bg-[#050505] overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0" style={gridStyle} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* === PART 1: MANIFESTO === */}
        {/* DI SINI: min-h-[80vh] dihapus, mb-32 diubah jadi mb-16 md:mb-20 */}
        <div id="philosophy" className="flex flex-col justify-center mb-16 md:mb-20 scroll-mt-32 pt-8">
          
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex items-center gap-2 mb-8">
            <div className="h-[1px] w-12 bg-purple-500"></div>
            <span className="text-purple-400 font-mono text-sm tracking-widest uppercase">The Creagen Manifesto</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-bold text-white leading-tight mb-12 max-w-5xl"
          >
            The Traditional Agency Model is <span className="text-white/20">Dead</span>. <br />
            <span className="text-white">Welcome to the Era of </span>
            
            {/* TOMBOL POP-UP DI SINI */}
            <HybridSpan onClick={onOpenModal}>Hybrid Intelligence.</HybridSpan>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg text-white/60 leading-relaxed font-light">
            <motion.p initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              We believe that in the next decade, there will only be two types of companies: those fully integrated with AI, and those that are obsolete. Creagen wasn't built to just "build websites." We were built to bridge the gap between human creativity and machine speed.
            </motion.p>
            <motion.p initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
              Our philosophy is simple: <strong>We don't sell hours. We sell velocity.</strong> By automating the mundane, we liberate our senior engineers and designers to focus on what truly matters—creating emotional resonance and robust architecture that scales.
            </motion.p>
          </div>
        </div>

        {/* === PART 2: THE PIPELINE (Angka Glow) === */}
        {/* DI SINI: py-20 diubah jadi py-8 */}
        <div id="our-process" className="relative py-8 scroll-mt-32">
          {/* DI SINI: mb-20 diubah jadi mb-12 */}
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">The <span className="text-blue-500">Pipeline</span></h3>
            <p className="text-white/50">How we turn chaos into code.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent -translate-x-1/2" />
            
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-start gap-6 p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors group ${
                  index % 2 === 0 ? "md:text-right md:flex-row-reverse md:mr-12" : "md:ml-12"
                } ${index % 2 === 0 ? "md:col-start-1" : "md:col-start-2"}`}
              >
                {/* Connector Dot */}
                <div className={`hidden md:block absolute top-1/2 w-4 h-4 rounded-full bg-[#050505] border-2 border-white/20 z-10 transition-colors duration-500 group-hover:border-[#DBC1AC] group-hover:bg-[#DBC1AC] ${
                  index % 2 === 0 ? "-right-[58px] translate-x-1/2" : "-left-[58px] -translate-x-1/2"
                }`} />
                
                <div className="flex-1">
                  {/* Angka dengan Warna Coffee & Glow */}
                  <div className={`
                    text-5xl font-bold mb-2 transition-all duration-500
                    text-[#4A4440]
                    group-hover:text-[#DBC1AC]
                    group-hover:drop-shadow-[0_0_15px_rgba(219,193,172,0.6)]
                    ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}
                  `}>
                    {step.number}
                  </div>
                  <h4 className={`text-xl font-bold text-white mb-3 flex items-center gap-2 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                    <step.icon size={20} className={step.color} />
                    {step.title}
                  </h4>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}