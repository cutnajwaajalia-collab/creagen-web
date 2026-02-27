import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, Sparkles, Command } from 'lucide-react';

// Import Sections & Components
import WorkSection from './WorkSection';
import PortfolioSection from './PortfolioSection';
import SolutionsSection from './SolutionsSection';
import MethodSection from './MethodSection';
import InsightsSection from './InsightsSection';
import ContactModal from './ContactModal';
import CommandSearch from './CommandSearch'; // <--- Pastikan file ini ada di folder src
import Footer from './Footer';

// --- 1. KOMPONEN BACKGROUND: AURORA BLOB ---
const AuroraBlob = ({ color, delay, duration, top, left, size, opacity = 0.4 }) => (
  <motion.div
    className="absolute rounded-full mix-blend-screen filter blur-[100px]"
    style={{ backgroundColor: color, top, left, width: size, height: size, opacity }}
    animate={{ scale: [1, 1.2, 1], x: [0, 50, -50, 0], y: [0, -50, 50, 0] }}
    transition={{ duration, repeat: Infinity, repeatType: "reverse", delay, ease: "easeInOut" }}
  />
);

// --- 2. KOMPONEN BACKGROUND: PARTIKEL DEBU ---
const DustParticle = () => {
  const randomX = Math.random() * 100;
  const randomY = Math.random() * 100;
  const randomDuration = 15 + Math.random() * 20;
  const randomSize = Math.random() * 2 + 1;

  return (
    <motion.div
      className="absolute bg-white rounded-full opacity-30"
      style={{ left: `${randomX}%`, top: `${randomY}%`, width: `${randomSize}px`, height: `${randomSize}px` }}
      animate={{ y: [0, -150], opacity: [0, 0.6, 0] }}
      transition={{ duration: randomDuration, repeat: Infinity, ease: "linear" }}
    />
  );
};

// --- 3. KOMPONEN NAVBAR: DROPDOWN & NAVLINK ---
const DropdownMenu = ({ items, isOpen }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="absolute top-full left-1/2 -translate-x-1/2 mt-5 min-w-[220px] z-50"
      >
        <div className="bg-[#0A0A0A]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl">
          {items.map((item, index) => (
            <motion.a
              key={index}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all font-medium tracking-wider"
              whileHover={{ x: 5 }}
            >
              {item}
            </motion.a>
          ))}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

const NavLink = ({ children, hasDropdown, dropdownItems }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative py-2" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <a href="#" className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors font-bold tracking-[0.15em]">
        {children}
        {hasDropdown && <ChevronDown size={14} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />}
      </a>
      {hasDropdown && <DropdownMenu items={dropdownItems} isOpen={isOpen} />}
    </div>
  );
};

const MagicSearchBar = ({ onClick }) => {
  // Daftar kata-kata yang akan muncul bergantian
  const phrases = [
    "High-performance UI?",
    "AI Development?",
    "Full-stack Solutions?",
    "Backend Automation?",
    "Conversion Systems?"
  ];

  const [displayText, setDisplayText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const typingSpeed = isDeleting ? 40 : 80; // Kecepatan hapus vs ketik
    
    const handleTyping = () => {
      if (!isDeleting && charIndex < currentPhrase.length) {
        // Sedang mengetik
        setDisplayText(currentPhrase.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      } else if (isDeleting && charIndex > 0) {
        // Sedang menghapus
        setDisplayText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      } else if (!isDeleting && charIndex === currentPhrase.length) {
        // Selesai mengetik, nunggu sebentar baru hapus
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && charIndex === 0) {
        // Selesai menghapus, ganti ke kata berikutnya
        setIsDeleting(false);
        setPhraseIndex(prev => (prev + 1) % phrases.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
      onClick={onClick}
      className="group relative cursor-pointer mt-8 mb-12 w-full max-w-2xl mx-auto z-20"
    >
      <div className="relative flex items-center gap-3 bg-black/40 backdrop-blur-md border border-white/[0.15] rounded-full px-6 py-4 shadow-2xl transition-all hover:bg-black/60 hover:border-blue-500/50">
        <Search className="text-white/40 w-5 h-5 group-hover:text-blue-400 transition-colors" />
        
        <div className="relative w-full text-left">
          <span className="text-white/60 font-light tracking-wide min-h-[1.5rem] inline-block">
            {displayText}
            <span className="inline-block w-[2px] h-5 bg-blue-500 ml-1 align-middle animate-pulse"></span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/[0.1]">
          <Command size={12} className="text-white/60" />
          <span className="text-xs text-white/60 font-mono font-bold">K</span>
        </div>
      </div>
      
      {/* Glow Effect saat Hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
    </motion.div>
  );
};

// --- KOMPONEN UTAMA (APP) ---
export default function CreagenApp() {
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false); // <--- State ini wajib ada

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] overflow-x-hidden text-white selection:bg-blue-500/30 selection:text-white">
      
      {/* BACKGROUND LAYER */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AuroraBlob color="#3B82F6" top="-20%" left="-10%" size="800px" duration={25} delay={0} opacity={0.5} />
        <AuroraBlob color="#64748B" top="40%" left="50%" size="700px" duration={30} delay={2} opacity={0.4} />
        <AuroraBlob color="#8B5CF6" top="60%" left="20%" size="500px" duration={28} delay={5} opacity={0.3} />
        {[...Array(50)].map((_, i) => <DustParticle key={i} />)}
      </div>

      <div className="relative z-10">
        {/* NAVBAR */}
        <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-4' : 'py-8'}`}>
          <div className="max-w-7xl mx-auto px-6">
            <div className={`backdrop-blur-xl border rounded-full px-8 py-4 flex items-center justify-between transition-all ${scrolled ? 'bg-[#0A0A0A]/70 border-white/10 shadow-lg' : 'bg-white/[0.03] border-white/[0.08]'}`}>
              <a href="#" className="text-xl font-bold tracking-[0.25em]">CREAGEN</a>
              <div className="hidden md:flex items-center gap-10">
                <a href="#work" className="text-sm text-white/70 hover:text-white font-bold tracking-[0.15em]">WORK</a>
                <NavLink hasDropdown dropdownItems={['Engineering', 'Visuals', 'AI Integration']}>SOLUTIONS</NavLink>
                <NavLink hasDropdown dropdownItems={['Our Process', 'Philosophy']}>METHOD</NavLink>
                <a href="#insights" className="text-sm text-white/70 hover:text-white font-bold tracking-[0.15em]">INSIGHTS</a>
              </div>
              <motion.button onClick={() => setIsModalOpen(true)} className="relative group p-[1px] rounded-full" whileHover={{ scale: 1.05 }}>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur opacity-70 group-hover:opacity-100" />
                <div className="relative bg-[#0A0A0A] px-6 py-3 rounded-full flex items-center gap-2">
                  <Sparkles size={14} className="text-blue-400" />
                  <span className="text-xs font-bold tracking-[0.15em]">START PROJECT</span>
                </div>
              </motion.button>
            </div>
          </div>
        </motion.nav>

        {/* HERO SECTION */}
        <div className="flex flex-col items-center justify-center min-h-[90vh] px-6 text-center pt-20">
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter">
            Where Vision Meets <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Artificial Intelligence</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-lg text-white/60 max-w-2xl font-light mb-8">
            We craft extraordinary digital experiences powered by cutting-edge AI technology, transforming ambitious ideas into reality.
          </motion.p>
          
          {/* PEMANGGIL MODAL SEARCH */}
          <MagicSearchBar onClick={() => setIsSearchOpen(true)} />
        </div>

        {/* MAIN SECTIONS */}
        <PortfolioSection />
        <WorkSection />
        <SolutionsSection />
        <MethodSection onOpenModal={() => setIsModalOpen(true)} />
        <InsightsSection />

        {/* FOOTER & MODALS */}
        <Footer />
        
        {/* MODAL SEARCH */}
        <CommandSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        
        {/* MODAL CONTACT */}
        <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </div>
  );
}