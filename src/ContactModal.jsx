import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'Full-Stack Development', // Default
    timeline: 'Standard (1-2 Months)', // Default
    budget: '$5k - $10k', // Default
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // FORMAT EMAIL OTOMATIS
    const subject = `Project Inquiry: ${formData.type} from ${formData.name}`;
    const body = `
Hi Creagen Team,

I'm interested in starting a new project. Here are the details:

--- CLIENT INFO ---
Name: ${formData.name}
Email: ${formData.email}

--- PROJECT SCOPE ---
Type: ${formData.type}
Timeline: ${formData.timeline}
Budget Estimation: ${formData.budget}

--- DETAILS ---
${formData.message}

Looking forward to hearing from you.
    `;

    // Buka Aplikasi Email User
    window.location.href = `mailto:hello@creagen.dev?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          
          {/* Backdrop Gelap */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-[#0F1115] border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Hiasan Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-center mb-6 relative z-10">
              <div>
                <h3 className="text-2xl font-bold text-white">Start a Project</h3>
                <p className="text-sm text-white/50">Let's build something extraordinary.</p>
              </div>
              <button onClick={onClose} className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              
              {/* 1. DATA DIRI (Basic) */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Email</label>
                  <input 
                    required 
                    type="email" 
                    placeholder="name@company.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              {/* 2. PROJECT TYPE (Dropdown - Pilihan Teknis) */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Project Type</label>
                <div className="relative">
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option>Full-Stack Web App (Next.js/React)</option>
                    <option>Company Profile / Landing Page</option>
                    <option>Mobile App Development</option>
                    <option>UI/UX Design & Branding</option>
                    <option>AI Integration / Chatbot</option>
                    <option>SEO & Growth Strategy</option>
                  </select>
                  {/* Panah Dropdown Custom */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/30">▼</div>
                </div>
              </div>

              {/* 3. TIMELINE & BUDGET (Gabungan Dropdown) */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* TIMELINE (Mengakomodasi "Rush" & "Big Project") */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Timeline</label>
                  <div className="relative">
                    <select 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
                      onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                    >
                      <option>Rush (Under 2 Weeks)</option>
                      <option selected>Standard (1-2 Months)</option>
                      <option>Long Term (3+ Months)</option>
                      <option>Flexible / Not Sure</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/30">▼</div>
                  </div>
                </div>

                {/* BUDGET (Filter Penting) */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Est. Budget</label>
                  <div className="relative">
                    <select 
                      className="w-full bg-white/5 border border-blue-500/30 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors appearance-none cursor-pointer"
                      onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    >
                      <option value="<$1k">Under $1,000</option>
                      <option value="$1k-5k">$1,000 - $5,000</option>
                      <option value="$5k-10k" selected>$5,000 - $10,000</option>
                      <option value="$10k+">$10,000+ (Enterprise)</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-blue-400/50">▼</div>
                  </div>
                </div>
              </div>

              {/* 4. PESAN (Brief) */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider">Project Details</label>
                <textarea 
                  required
                  rows="3"
                  placeholder="Tell us about the features, goals, or problems you want to solve..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold tracking-widest uppercase py-4 rounded-xl shadow-lg shadow-blue-900/20 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <Send size={16} /> Send Inquiry
              </button>

            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}