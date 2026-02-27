import React from "react";
import { motion } from "framer-motion";

// --- DATA PROJECTS ZIG-ZAG ---
const projects = [
  {
    id: 1,
    title: "Tactical Campaign Assets",
    category: "E-COMMERCE GROWTH",
    description: "Conversion-engineered assets built to turn traffic into revenue. Built on urgency-driven UI and automated sales flows."
  },
  {
    id: 2,
    title: "Revenue-Driven Interface",
    category: "CONVERSION DESIGN",
    description: "Figma-to-Code optimized designs focused on user retention and data-backed visual hierarchy."
  },
  {
    id: 3,
    title: "Automated Business Engines",
    category: "BACKEND ENGINEERING",
    description: "Smart backend logic using high-performance API integrations between Shopify, ShipHero, and Klaviyo."
  },
  {
    id: 4,
    title: "Intelligent Interface Systems",
    category: "FRONT-END ENGINEERING",
    description: "High-performance interfaces built for real-time data streaming and complex analytics visualization."
  },
  {
    id: 5,
    title: "Architectural Data Systems",
    category: "FULL-STACK ENGINEERING",
    description: "Engineering end-to-end applications powered by intelligent database architectures. Focus on real-time data integrity."
  }
];

// --- MAHAKARYA MICRO-UI (RAYCAST STYLE) ---
const ProjectVisual = ({ id }) => {
  switch (id) {
    case 1: 
      return (
        <div className="absolute inset-0 flex items-center justify-center p-6 bg-[#030303]">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          <div className="relative w-full h-full border border-white/5 bg-white/[0.02] rounded-xl backdrop-blur-md p-4 flex flex-col justify-between overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
            <div className="flex justify-between items-center z-10">
              <span className="text-[9px] font-mono text-white/40 tracking-widest">REV_STREAM</span>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[9px] font-mono text-emerald-400">+24.8%</span>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-2/3 opacity-70">
              <svg viewBox="0 0 400 150" className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, ease: "easeInOut" }} d="M0,150 L0,120 C50,120 80,140 120,100 C160,60 200,90 250,50 C300,10 350,40 400,20 L400,150 Z" fill="url(#grad1)" />
                <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, ease: "easeInOut" }} d="M0,120 C50,120 80,140 120,100 C160,60 200,90 250,50 C300,10 350,40 400,20" fill="none" stroke="#0ea5e9" strokeWidth="2" />
                <motion.circle r="4" fill="#fff" filter="drop-shadow(0 0 6px #0ea5e9)"><animateMotion dur="6s" repeatCount="indefinite" path="M0,120 C50,120 80,140 120,100 C160,60 200,90 250,50 C300,10 350,40 400,20" /></motion.circle>
              </svg>
            </div>
          </div>
        </div>
      );

    case 2:
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-[#030303]">
          <div className="absolute top-1/4 left-1/4 w-3 h-3 border-t border-l border-white/20" />
          <div className="absolute bottom-1/4 right-1/4 w-3 h-3 border-b border-r border-white/20" />
          <div className="relative w-48 h-28 flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
            <div className="absolute inset-0 border border-dashed border-white/20 rounded-lg" />
            <div className="relative w-3/4 h-1/2 bg-white/[0.03] border border-white/10 rounded-md shadow-2xl backdrop-blur-md overflow-hidden flex items-center justify-center">
              <motion.div animate={{ left: ['-100%', '200%'] }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 1 }} className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-purple-400/20 to-transparent skew-x-12" />
              <div className="w-1/2 h-2 bg-white/10 rounded-full" />
            </div>
            <div className="absolute -top-4 left-0 right-0 flex items-center gap-2 opacity-50">
              <div className="flex-1 h-[1px] bg-white/20" />
              <span className="text-[8px] font-mono text-white/60">320px</span>
              <div className="flex-1 h-[1px] bg-white/20" />
            </div>
            <div className="absolute -left-6 top-0 bottom-0 flex flex-col items-center gap-2 opacity-50">
              <div className="flex-1 w-[1px] bg-white/20" />
              <span className="text-[8px] font-mono text-white/60 -rotate-90">120px</span>
              <div className="flex-1 w-[1px] bg-white/20" />
            </div>
          </div>
        </div>
      );

    case 3:
      return (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-[#030303]">
          <div className="flex w-full px-12 justify-between items-center relative">
            <div className="absolute left-16 right-16 h-[1px] bg-white/10" />
            <div className="flex flex-col gap-4 z-10">
              <div className="w-8 h-8 rounded-lg border border-white/10 bg-white/[0.02] flex items-center justify-center shadow-[inset_0_0_10px_rgba(255,255,255,0.02)]"><div className="w-1.5 h-1.5 rounded-full bg-white/20" /></div>
              <div className="w-8 h-8 rounded-lg border border-white/10 bg-white/[0.02] flex items-center justify-center"><div className="w-1.5 h-1.5 rounded-full bg-white/20" /></div>
            </div>
            <div className="relative z-10 w-12 h-12 rounded-xl border border-white/20 bg-[#050505] shadow-[0_0_30px_rgba(52,211,153,0.1)] flex items-center justify-center">
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute inset-1 rounded-lg border border-dashed border-emerald-500/30" />
               <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            </div>
            <div className="z-10 w-8 h-8 rounded-lg border border-white/10 bg-white/[0.02] flex items-center justify-center"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" /></div>
            <motion.div animate={{ x: [0, 150] }} transition={{ duration: 1.5, repeat: Infinity, ease: "circIn" }} className="absolute left-16 top-[22px] w-4 h-[1px] bg-gradient-to-r from-transparent to-emerald-400" />
            <motion.div animate={{ x: [0, 150] }} transition={{ duration: 1.5, repeat: Infinity, ease: "circIn", delay: 0.7 }} className="absolute left-16 bottom-[22px] w-4 h-[1px] bg-gradient-to-r from-transparent to-emerald-400" />
          </div>
          <span className="text-[8px] font-mono text-emerald-500/50 tracking-widest mt-2">SYS.ROUTE_ACTIVE</span>
        </div>
      );

    case 4:
      return (
        <div className="absolute inset-0 flex items-center justify-center p-8 bg-[#030303]">
          <div className="w-full h-full flex items-end gap-1.5 opacity-80 relative">
            {[...Array(24)].map((_, i) => {
              const height = 20 + Math.random() * 60;
              return (
                <motion.div key={i} animate={{ height: [`${height}%`, `${height + (Math.random()*20 - 10)}%`, `${height}%`] }} transition={{ duration: 2 + Math.random(), repeat: Infinity, ease: "easeInOut" }} className="flex-1 bg-gradient-to-t from-orange-500/20 to-orange-400/50 rounded-t-sm border-t border-orange-300/40 relative overflow-hidden">
                  <div className="absolute top-0 w-full h-2 bg-white/20 blur-[2px]" />
                </motion.div>
              );
            })}
            <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-transparent to-[#030303] pointer-events-none" />
            <motion.div animate={{ left: ['10%', '90%', '10%'] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute top-0 bottom-0 w-[1px] bg-orange-400/50 shadow-[0_0_10px_#f97316] pointer-events-none">
              <div className="absolute -top-3 -translate-x-1/2 bg-orange-500/20 border border-orange-500/40 px-1 rounded text-[6px] font-mono text-orange-200">LIVE</div>
            </motion.div>
          </div>
        </div>
      );

    case 5:
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-[#030303] overflow-hidden">
          <div className="absolute w-64 h-64 bg-indigo-500/10 blur-[60px] rounded-full" />
          <div className="relative w-full h-full flex flex-col items-center justify-center gap-4">
            <motion.div animate={{ opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 2, repeat: Infinity }} className="absolute top-8 bottom-8 w-[2px] bg-gradient-to-b from-indigo-300/0 via-indigo-400 to-indigo-300/0 blur-[1px] z-0" />
            <div className="z-10 w-48 h-8 rounded-lg border border-white/10 bg-white/[0.03] backdrop-blur-md flex items-center px-4 shadow-[0_10px_20px_rgba(0,0,0,0.5)] group-hover:-translate-y-1 transition-transform duration-500"><span className="text-[8px] font-mono text-white/50 tracking-widest">LAYER_01: EDGE</span></div>
            <div className="z-10 w-40 h-8 rounded-lg border border-indigo-500/30 bg-indigo-500/[0.05] backdrop-blur-md flex items-center px-4 shadow-[0_10px_20px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-500"><div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse mr-2 shadow-[0_0_8px_#818cf8]" /><span className="text-[8px] font-mono text-indigo-300 tracking-widest">LAYER_02: LOGIC</span></div>
            <div className="z-10 w-32 h-8 rounded-lg border border-white/10 bg-white/[0.03] backdrop-blur-md flex items-center px-4 shadow-[0_10px_20px_rgba(0,0,0,0.5)] group-hover:translate-y-1 transition-transform duration-500"><span className="text-[8px] font-mono text-white/50 tracking-widest">LAYER_03: DB</span></div>
          </div>
        </div>
      );

    default:
      return null;
  }
};

// --- KOMPONEN UTAMA WORK SECTION ---
export default function WorkSection() {
  return (
    <section id="work" className="relative py-20 px-6 max-w-6xl mx-auto overflow-visible">
      
      {/* Premium Background Grid */}
      <div className="absolute inset-0 -z-10 opacity-[0.02]" style={{ backgroundImage: "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)", backgroundSize: "80px 80px" }} />

      {/* SECTION HEADER (FEATURED ENGAGEMENTS) */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mb-32 text-center"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
          Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Engagements</span>
        </h2>
        <p className="text-white/40 mt-6 max-w-2xl mx-auto leading-relaxed">
          Structured execution across commerce, engineering, and intelligent systems.
        </p>
      </motion.div>

      {/* ZIG-ZAG SCROLL PANELS */}
      <div className="space-y-40">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            <div className={`flex flex-col md:flex-row items-start md:items-center justify-between gap-16 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
              
              <div className="max-w-xl">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-[1px] w-8 bg-blue-500/50" />
                  <span className="text-[10px] tracking-[0.3em] text-white/50 uppercase font-mono">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-semibold mb-6 leading-tight tracking-tight">
                  {project.title}
                </h3>
                <p className="text-white/50 leading-relaxed text-[15px] max-w-[90%]">
                  {project.description}
                </p>
              </div>

              <div className="relative w-full md:w-[420px] h-[240px] rounded-2xl border border-white/10 overflow-hidden bg-[#050505] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_20px_40px_rgba(0,0,0,0.5)] group hover:border-white/20 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
                <ProjectVisual id={project.id} />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}