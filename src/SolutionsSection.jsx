import React, { useRef, useEffect } from 'react'; 
import { motion } from 'framer-motion';
import { Aperture, TrendingUp, Terminal, Play, CheckCircle2 } from 'lucide-react';

// --- STYLE CONFIGURATION ---
const gridStyle = {
  backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
  backgroundSize: '50px 50px',
  maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
  WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)'
};

// --- KOMPONEN VISUAL ---
const EngineeringVisual = () => (
  <div className="relative w-full max-w-md mx-auto">
    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="bg-[#0F1115]/80 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-2xl">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/5">
        <div className="w-3 h-3 rounded-full bg-red-500/50" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
        <div className="w-3 h-3 rounded-full bg-green-500/50" />
        <div className="ml-2 text-[10px] text-white/30 font-mono">api.creagen.dev</div>
      </div>
      <div className="p-5 font-mono text-xs md:text-sm text-blue-300/80 leading-relaxed">
        <p><span className="text-purple-400">const</span> <span className="text-yellow-200">creagenStack</span> = {"{"}</p>
        <p className="pl-4">frontend: <span className="text-green-400">"Next.js 14"</span>,</p>
        <p className="pl-4">backend: <span className="text-green-400">"Node.js & Go"</span>,</p>
        <p className="pl-4">database: <span className="text-green-400">"PostgreSQL"</span>,</p>
        <p className="pl-4">performance: <span className="text-orange-400">"Optimized"</span></p>
        <p>{"}"};</p>
      </div>
    </motion.div>
    <div className="absolute -inset-4 bg-blue-500/20 blur-3xl -z-10 rounded-full opacity-50" />
  </div>
);

const VisualsVisual = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.8;
      videoRef.current.play().catch(error => {
        console.log("Autoplay prevented:", error);
      });
    }
  }, []);

  return (
    <div className="relative w-full max-w-md mx-auto">
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} 
        className="bg-[#0F1115]/80 backdrop-blur-md border border-white/10 rounded-xl p-4 shadow-2xl"
      >
        <div className="relative aspect-video rounded-lg overflow-hidden mb-4 group border border-white/5 bg-black">
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
          >
            <source src="https://videos.pexels.com/video-files/3129671/3129671-hd_1280_720_30fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-transparent to-transparent opacity-60"></div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="absolute w-12 h-12 rounded-full bg-white/20 animate-ping opacity-20"></div>
            <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg z-10">
              <Play size={20} className="ml-1 text-white fill-white opacity-90" />
            </div>
          </div>
          <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white/70">
            4K RAW
          </div>
        </div>
        <div className="flex justify-between items-center px-1">
          <div className="flex gap-2">
            <div className="w-5 h-5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
            <div className="w-5 h-5 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
            <div className="w-5 h-5 rounded-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.5)]" />
          </div>
          <div className="text-[10px] text-white/40 tracking-widest uppercase font-mono">
            Color Graded
          </div>
        </div>
      </motion.div>
      <div className="absolute -inset-4 bg-purple-500/20 blur-3xl -z-10 rounded-full opacity-50" />
    </div>
  );
};

const GrowthVisual = () => (
  <div className="relative w-full max-w-md mx-auto">
    <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="bg-[#0F1115]/80 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-2xl">
      <div className="flex justify-between items-end mb-4">
        <div><div className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Total Traffic</div><div className="text-2xl font-bold text-white">+128.4%</div></div>
        <div className="text-green-400 bg-green-400/10 px-2 py-1 rounded text-xs flex items-center gap-1"><TrendingUp size={12} /> SEO</div>
      </div>
      <div className="flex items-end gap-2 h-24 mt-4">
        {[40, 60, 45, 70, 55, 85, 100].map((h, i) => (
          <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} transition={{ delay: i * 0.1, duration: 0.5 }} className="flex-1 bg-gradient-to-t from-emerald-900 to-emerald-500 rounded-t-sm opacity-80" />
        ))}
      </div>
    </motion.div>
    <div className="absolute -inset-4 bg-emerald-500/20 blur-3xl -z-10 rounded-full opacity-50" />
  </div>
);

// --- KOMPONEN ITEM SOLUSI (DIKURANGI PADDINGNYA) ---
const SolutionItem = ({ id, title, desc, icon: Icon, features, visual, align = "left" }) => {
  return (
    // DI SINI: py-20 diubah jadi py-12 md:py-16
    <div id={id} className={`flex flex-col md:flex-row items-center gap-12 md:gap-20 py-12 md:py-16 scroll-mt-32 ${align === "right" ? "md:flex-row-reverse" : ""}`}>
      
      <motion.div initial={{ opacity: 0, x: align === "left" ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="flex-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest text-blue-300 mb-6">
          <Icon size={14} /> {title.toUpperCase()}
        </div>
        <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
          {title === "Engineering" && "Full-Stack Mastery."}
          {title === "Visuals" && "Visual Storytelling."}
          {title === "Growth" && "Data-Driven Scale."}
        </h3>
        <p className="text-lg text-white/60 mb-8 leading-relaxed max-w-md">{desc}</p>
        <ul className="space-y-3">
          {features.map((feat, i) => (
            <li key={i} className="flex items-center gap-3 text-sm text-white/80"><CheckCircle2 size={16} className="text-blue-500" />{feat}</li>
          ))}
        </ul>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex-1 w-full">
        {visual}
      </motion.div>
    </div>
  );
};

// --- KOMPONEN UTAMA (DIKURANGI PADDING DAN MARGINNYA) ---
export default function SolutionsSection() {
  return (
    // DI SINI: py-32 diubah jadi py-16 md:py-20
    <section className="relative z-10 py-16 md:py-20 overflow-hidden bg-transparent">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505] z-0" />
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute inset-0 opacity-[0.03] blur-[1px]" style={gridStyle} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* DI SINI: mb-24 diubah jadi mb-16 md:mb-20 */}
        <div className="text-center mb-16 md:mb-20">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-bold text-white mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-slate-400">Solutions</span>
          </motion.h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">We don't just provide services; we build comprehensive ecosystems for your digital success.</p>
        </div>

        <SolutionItem 
          id="engineering" 
          title="Engineering" 
          desc="Robust architecture for scalable web applications." 
          icon={Terminal} 
          features={['Full-Stack Web Apps', 'High-Performance API', 'Secure Database Architecture']} 
          visual={<EngineeringVisual />} 
          align="left" 
        />

        <SolutionItem 
          id="visuals" 
          title="Visuals" 
          desc="Captivating design and videography that captures your brand's essence." 
          icon={Aperture} 
          features={['Cinematic Videography', 'Brand Identity Design', 'Motion Graphics']} 
          visual={<VisualsVisual />} 
          align="right" 
        />

        <SolutionItem 
          id="ai-integration" 
          title="Growth" 
          desc="Strategic SEO and data analytics powered by our specialized growth team." 
          icon={TrendingUp} 
          features={['Advanced SEO Strategy', 'Data Analytics & Insights', 'Conversion Rate Optimization']} 
          visual={<GrowthVisual />} 
          align="left" 
        />

      </div>
    </section>
  );
}