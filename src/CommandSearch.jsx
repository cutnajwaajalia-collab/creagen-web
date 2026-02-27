import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Sparkles, Code, Layout, Cpu } from 'lucide-react';

const CommandSearch = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");

  // Daftar kata kunci (Pills)
  const tags = [
    { label: "AI Automation", icon: <Sparkles size={14}/> },
    { label: "Full Stack", icon: <Code size={14}/> },
    { label: "UI/UX Design", icon: <Layout size={14}/> },
    { label: "Data Engine", icon: <Cpu size={14}/> }
  ];

  // 1. Fungsi Handler saat menekan tombol Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && query.trim() !== "") {
      const searchTerm = query.toLowerCase();

      // Logika Scroll Otomatis berdasarkan keyword
      if (searchTerm.includes("ai") || searchTerm.includes("automation")) {
        document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" });
      } else if (searchTerm.includes("full stack") || searchTerm.includes("work") || searchTerm.includes("portfolio")) {
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
      } else if (searchTerm.includes("ui") || searchTerm.includes("ux") || searchTerm.includes("design")) {
        document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
      } else {
        // Jika tidak ada keyword yang spesifik, munculkan alert
        alert(`Searching for: ${query}. Kami akan mencari data yang relevan.`);
      }
      
      // Reset query dan tutup modal
      setQuery("");
      onClose();
    }
  };

  // Logic untuk menutup modal dengan tombol ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-start justify-center pt-[15vh] px-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-2xl bg-[#121212] border border-white/10 rounded-3xl shadow-[0_0_50px_-12px_rgba(59,130,246,0.5)] overflow-hidden"
          >
            <div className="p-6">
              {/* Input Area */}
              <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                <Search className="text-blue-500" size={24} />
                <input 
                  autoFocus
                  type="text"
                  placeholder="What are you looking for?" 
                  className="bg-transparent w-full text-white text-xl outline-none placeholder:text-white/20 font-light"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown} // <--- FUNGSI ENTER TERPASANG
                />
                <button 
                  onClick={onClose} 
                  className="p-2 hover:bg-white/5 rounded-full text-white/40 transition-colors"
                >
                  <X size={20}/>
                </button>
              </div>

              {/* Quick Filters */}
              <div className="mt-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold mb-4 ml-1">
                  Quick Filters
                </p>
                <div className="flex flex-wrap gap-3">
                  {tags.map((tag) => (
                    <button 
                      key={tag.label}
                      onClick={() => setQuery(tag.label)}
                      className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-blue-600/20 hover:text-blue-400 border border-white/5 rounded-xl text-sm transition-all duration-300 text-white/70 group"
                    >
                      <span className="text-blue-400 group-hover:text-blue-300 transition-colors">
                        {tag.icon}
                      </span>
                      {tag.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status Preview */}
              {query && (
                <div className="mt-8 pt-6 border-t border-white/5">
                  <p className="text-xs text-blue-400/80 italic font-light">
                    Press <span className="font-bold text-blue-400">Enter</span> to search for "{query}"
                  </p>
                </div>
              )}
            </div>
            
            <div className="bg-white/[0.02] px-6 py-3 flex justify-between items-center border-t border-white/5">
                <p className="text-[10px] text-white/20 uppercase tracking-widest">ESC to close</p>
                <div className="flex gap-2">
                    <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[9px] text-white/40">Enter ↵</kbd>
                </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandSearch;