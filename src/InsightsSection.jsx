import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User } from 'lucide-react';

// --- DATA ARTIKEL NYATA (REAL LINKS & IMAGES) ---
const articles = [
  {
    id: 1,
    title: "Understanding React Server Components",
    category: "FRONT-END",
    author: "Vercel",
    date: "Oct 25, 2024",
    excerpt: "Everything you need to know about React Server Components, how they work, and how they improve performance by sending zero JavaScript to the client.",
    imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop", // Gambar React
    link: "https://vercel.com/blog/understanding-react-server-components"
  },
  {
    id: 2,
    title: "Prompt Engineering Guide by OpenAI",
    category: "AI & ML",
    author: "OpenAI",
    date: "Jan 12, 2025",
    excerpt: "Strategies and tactics for getting better results from large language models. Learn how to craft prompts that generate accurate and complex logic.",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop", // Gambar ChatGPT/AI
    link: "https://platform.openai.com/docs/guides/prompt-engineering"
  },
  {
    id: 3,
    title: "Vector Databases: A Beginner's Guide",
    category: "BACKEND DATA",
    author: "Pinecone",
    date: "Feb 02, 2025",
    excerpt: "How vector databases work and why they are the essential backbone for building Long-Term Memory in modern AI applications and RAG systems.",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop", // Gambar Server Data
    link: "https://www.pinecone.io/learn/vector-database/"
  },
  {
    id: 4,
    title: "The Future of CSS: Native Nesting & More",
    category: "UI DESIGN",
    author: "Chrome Dev",
    date: "Feb 18, 2025",
    excerpt: "CSS native nesting is finally here. Say goodbye to SCSS/LESS preprocessors and see how native CSS is evolving to build robust design systems.",
    imageUrl: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=1000&auto=format&fit=crop", // Gambar Code Design
    link: "https://developer.chrome.com/articles/css-nesting/"
  },
  {
    id: 5,
    title: "Building Scalable AI Apps with Generative UI",
    category: "FULL-STACK",
    author: "Vercel Blog",
    date: "Mar 10, 2025",
    excerpt: "Move beyond simple chat interfaces. Learn how to use the AI SDK to stream real-time React components directly from LLM responses.",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop", // Gambar Global Network
    link: "https://vercel.com/blog/ai-sdk-3-generative-ui"
  },
  {
    id: 6,
    title: "Figma to React: The Ultimate Pipeline",
    category: "WORKFLOW",
    author: "Smashing Mag",
    date: "Mar 22, 2025",
    excerpt: "A deep dive into bridging the gap between designers and developers. How to extract design tokens and structure robust UI component libraries.",
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop", // Gambar Figma
    link: "https://www.smashingmagazine.com/2022/05/figma-to-react-ultimate-guide/"
  }
];

// --- KOMPONEN KARTU ARTIKEL (SEKARANG BISA DIKLIK) ---
const ArticleCard = ({ article, index }) => {
  return (
    // motion.a mengubah div menjadi tag link (<a>) yang bisa diklik
    <motion.a
      href={article.link}
      target="_blank" // Buka di tab baru
      rel="noopener noreferrer" // Keamanan ekstra
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col h-full bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] cursor-pointer"
    >
      {/* 1. Thumbnail Image (Preview Nyata) */}
      <div className="relative h-48 w-full overflow-hidden bg-black">
        {/* Gambar Nyata dengan efek Zoom pelan saat di-hover */}
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-in-out"
        />
        
        {/* Gradient Overlay biar teks kategori tetap terbaca & menyatu dengan warna bawah */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-90" />
        
        {/* Badge Kategori */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-[9px] font-bold tracking-widest uppercase text-white bg-black/60 backdrop-blur-md rounded-md border border-white/10 shadow-lg">
            {article.category}
          </span>
        </div>
      </div>

      {/* 2. Konten Artikel */}
      <div className="flex-1 p-6 flex flex-col">
        {/* Meta Data (Tanggal & Penulis) */}
        <div className="flex items-center gap-4 text-[11px] text-white/40 mb-3 font-mono tracking-wide">
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-blue-400/70" /> {article.date}
          </div>
          <div className="flex items-center gap-1.5">
            <User size={12} className="text-purple-400/70" /> {article.author}
          </div>
        </div>

        {/* Judul */}
        <h3 className="text-xl font-semibold text-white mb-3 leading-snug group-hover:text-blue-400 transition-colors duration-300">
          {article.title}
        </h3>

        {/* Cuplikan Isi */}
        <p className="text-sm text-white/50 leading-relaxed mb-6 flex-1 font-light">
          {article.excerpt}
        </p>

        {/* Tombol Read More */}
        <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-bold text-white/50 tracking-widest uppercase group-hover:text-white transition-colors duration-300">
            Read Full Article
          </span>
          {/* Lingkaran Panah */}
          <div className="w-8 h-8 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white/50 group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-white group-hover:scale-110 transition-all duration-300">
            <ArrowRight size={14} className="group-hover:-rotate-45 transition-transform duration-300" />
          </div>
        </div>
      </div>
    </motion.a>
  );
};

// --- KOMPONEN UTAMA SECTION ---
export default function InsightsSection() {
  return (
    <section id="insights" className="relative z-10 py-16 md:py-20 bg-[#050505]">
      
      {/* Background Glow Halus */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-8">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="h-[1px] w-8 bg-blue-500"></div>
              <span className="text-blue-400 font-mono text-xs tracking-widest uppercase">Thought Leadership</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
            >
              Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Insights</span>
            </motion.h2>
            <p className="text-white/50 max-w-xl text-lg font-light">
              Decoding the future of technology, SEO dynamics, and AI integration. Stay ahead of the curve.
            </p>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-bold tracking-widest text-white hover:bg-white hover:text-black transition-all duration-300"
          >
            VIEW ALL POSTS
          </motion.button>
        </div>

        {/* Grid Artikel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {articles.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}