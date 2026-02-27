import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronLeft, ChevronRight, Activity } from "lucide-react";

// ======================================================================
// 1. KUSTOM ANIMASI: PIXEL TIC-TAC-TOE
// ======================================================================
const TicTacToePixelAnim = () => {
  const cells = [
    { id: 0, char: 'X', delay: 0.0 }, { id: 4, char: 'O', delay: 0.5 }, { id: 2, char: 'X', delay: 1.0 },
    { id: 8, char: 'O', delay: 1.5 }, { id: 6, char: 'X', delay: 2.0 }, { id: 3, char: 'O', delay: 2.5 },
    { id: 1, char: 'X', delay: 3.0 }, { id: 5, char: ' ', delay: 3.5 }, { id: 7, char: ' ', delay: 4.0 },
  ];

  return (
    <div className="w-full h-full bg-[#020205]/80 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#1e3a8a 1px, transparent 1px), linear-gradient(90deg, #1e3a8a 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="grid grid-cols-3 gap-1 p-2 bg-blue-950/30 border border-blue-500/30 rounded-xl backdrop-blur-md z-10 mb-10 shadow-[0_0_30px_rgba(59,130,246,0.15)]">
        {cells.map((cell) => (
          <div key={cell.id} className="w-12 h-12 md:w-16 md:h-16 bg-[#05050A] border border-blue-500/20 flex items-center justify-center">
            <motion.span className="text-2xl md:text-3xl font-mono font-bold text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]" animate={{ opacity: [0, 1, 1, 0] }} transition={{ duration: 4, repeat: Infinity, delay: cell.delay, times: [0, 0.1, 0.8, 1], ease: "linear" }}>
              {cell.char}
            </motion.span>
          </div>
        ))}
      </div>
      <motion.div className="absolute bottom-[20%] text-blue-500 font-mono text-[10px] tracking-[0.4em] uppercase z-10 font-bold" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity, ease: "steps(2, end)" }}>SYS.LOADING_</motion.div>
    </div>
  );
};

// ======================================================================
// 2. DATA PORTFOLIO
// ======================================================================
const galleryItems = [
  { title: "Minimalist Portfolio", type: "video", desc: "Next-generation data visualization and network flow interface.", media: "https://videos.pexels.com/video-files/3129671/3129671-hd_1280_720_30fps.mp4", link: "https://minimalist-portfolio-virid.vercel.app" },
  { title: "Room Homepage", type: "image", desc: "High-end interior e-commerce with seamless user experience.", media: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop", link: "https://room-homepage-zeta-six.vercel.app" },
  { title: "Productivity Todo App", type: "video", desc: "System running logic and code typing interaction.", media: "https://videos.pexels.com/video-files/853889/853889-hd_1920_1080_25fps.mp4", link: "https://todo-app-haikalmol.vercel.app" },
  { title: "Coffee Roaster Stats", type: "video", desc: "Real-time subscription data charts and running numbers.", media: "https://videos.pexels.com/video-files/5888844/5888844-uhd_3840_2160_24fps.mp4", link: "https://coffeeroaster.vercel.app" },
  { title: "Jewellery Brand Landing", type: "video", desc: "Elegant sparkles and luxury light leaks for high-end retail.", media: "https://videos.pexels.com/video-files/8561494/8561494-hd_1920_1080_25fps.mp4", link: "https://creagen-landingpage-demo.netlify.app" },
  { title: "Galleria Art Slideshow", type: "video", desc: "Abstract flowing forms representing digital artistry.", media: "https://videos.pexels.com/video-files/2759477/2759477-hd_1280_720_30fps.mp4", link: "https://galleria-seven.vercel.app" },
  { title: "Tic Tac Toe Multiplayer", type: "component", desc: "Real-time geometric multiplayer logic execution.", media: null, link: "https://tic-tac-toe-eta-lovat.vercel.app" }
];

// ======================================================================
// 3. KOMPONEN UTAMA PORTFOLIO
// ======================================================================
export default function PortfolioSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
    }, 4000); 
    return () => clearInterval(timer);
  }, [isHovered]);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  const handleDotClick = (index) => setCurrentIndex(index);

  const getOffset = (index) => {
    let offset = index - currentIndex;
    const length = galleryItems.length;
    if (offset < -Math.floor(length / 2)) offset += length;
    if (offset > Math.floor(length / 2)) offset -= length;
    return offset;
  };

  return (
    <section id="portfolio" className="relative w-full py-24 bg-transparent overflow-hidden flex flex-col items-center border-b border-white/5">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center gap-3 mb-16 z-20">
        <div className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span></div>
        <span className="text-xs font-mono tracking-[0.2em] text-blue-300/80 uppercase font-bold">Spatial Project Gallery</span>
        <div className="w-16 h-[1px] bg-gradient-to-r from-blue-500/50 to-transparent" />
      </motion.div>

      <div className="relative w-full max-w-7xl h-[400px] md:h-[500px] flex items-center justify-center perspective-[1200px]" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
        {galleryItems.map((item, index) => {
          const offset = getOffset(index);
          const isCenter = offset === 0;
          const xPos = offset * 180;
          const scale = isCenter ? 1 : 0.8 - Math.abs(offset) * 0.1;
          const zIndex = 50 - Math.abs(offset);
          const opacity = isCenter ? 1 : 1 - Math.abs(offset) * 0.3;
          const rotateY = offset * -15;
          const blur = isCenter ? 0 : Math.abs(offset) * 2;

          return (
            <motion.div
              key={index}
              animate={{ x: `${xPos}%`, scale: scale, zIndex: zIndex, opacity: opacity, rotateY: `${rotateY}deg`, filter: `blur(${blur}px)` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`absolute w-[280px] h-[350px] md:w-[400px] md:h-[480px] rounded-[40px] group/item ${isCenter ? "z-50" : "z-0"}`}
              style={{ transformStyle: "preserve-3d" }}
              onClick={() => !isCenter && handleDotClick(index)}
            >
              {isCenter && (
                <div className="absolute inset-0 pointer-events-none -z-10 animate-pulse transition-opacity duration-1000">
                  <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-48 h-[80%] bg-blue-600/30 blur-[70px] rounded-full" />
                  <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-48 h-[80%] bg-purple-600/30 blur-[70px] rounded-full" />
                </div>
              )}

              <div className={`relative w-full h-full rounded-[40px] overflow-hidden border transition-all duration-500 ${isCenter ? "border-blue-500/40 shadow-[0_0_80px_-20px_rgba(59,130,246,0.3)]" : "border-white/5"}`}>
                <div className="absolute inset-0 bg-[#0A0A0A]">
                  {item.type === 'video' && (<video autoPlay loop muted playsInline className="w-full h-full object-cover opacity-80 group-hover/item:opacity-100 transition-opacity duration-500"><source src={item.media} type="video/mp4" /></video>)}
                  {item.type === 'image' && (<img src={item.media} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover/item:opacity-100 group-hover/item:scale-110 transition-all duration-700 ease-out" />)}
                  {item.type === 'component' && (<TicTacToePixelAnim />)}
                </div>
                <div className={`absolute inset-0 transition-colors duration-500 pointer-events-none ${isCenter ? 'bg-gradient-to-t from-black/95 via-black/20 to-transparent' : 'bg-black/60'}`} />
                <AnimatePresence>
                  {isCenter && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="absolute bottom-4 left-4 right-4 bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-3xl p-5 z-20 overflow-hidden">
                       <div className="flex justify-between items-start mb-2">
                          <h3 className="text-white font-bold text-lg md:text-xl leading-tight tracking-tight">{item.title}</h3>
                          <a href={item.link} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-lg shadow-blue-600/20"><ExternalLink size={14} /></a>
                        </div>
                        <p className="text-white/50 text-[11px] leading-relaxed font-light">{item.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-12 z-20 flex items-center gap-4 bg-[#0A0A0A]/80 backdrop-blur-md border border-white/10 rounded-full p-2 px-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <button onClick={handlePrev} className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all">
          <ChevronLeft size={18} />
        </button>
        <div className="flex items-center gap-2 px-4 border-l border-r border-white/10">
          <Activity size={14} className="text-blue-500" />
          <span className="text-xs font-mono text-white/70 w-[160px] text-center truncate">{galleryItems[currentIndex].title}</span>
        </div>
        <button onClick={handleNext} className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all">
          <ChevronRight size={18} />
        </button>
      </motion.div>
    </section>
  );
}