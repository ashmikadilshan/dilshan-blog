import React, { useEffect, useState } from 'react';
import { ChevronRight, ArrowDownRight, Sparkles, Code, Globe, Cpu } from 'lucide-react';
import { motion, useAnimation } from 'motion/react';

export function Hero() {
  const [activeWordIdx, setActiveWordIdx] = useState(0);
  const rotationWords = ['React', 'TypeScript', 'Java', 'Next.js', 'Spring Boot'];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveWordIdx((prev) => (prev + 1) % rotationWords.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero-area" className="relative min-h-[75vh] flex flex-col items-center justify-center pt-8 pb-16 px-4 overflow-hidden border-b border-indigo-950/20">
      {/* Absolute Ambient Glow Orbits with Sleek design system traits */}
      <div className="absolute top-[20%] left-[30%] -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#8B5CF6]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[20%] w-[380px] h-[380px] bg-[#6366F1]/10 rounded-full blur-[110px] pointer-events-none" />

      {/* Decorative top badge matching Sleek Theme */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-[#8B5CF6] text-xs font-bold uppercase tracking-wider mb-8"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B5CF6] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8B5CF6]"></span>
        </span>
        PORTFOLIO & TECHNICAL JOURNAL
      </motion.div>

      {/* Core Display Hero Name */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
        className="text-5xl sm:text-7xl font-extrabold tracking-tighter text-center selection:bg-[#8B5CF6]/30 text-white mb-2 leading-none"
      >
        Dilshan <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#6366F1]">Blogs</span>
      </motion.h1>

      {/* Explore, Learn, Build words */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 md:gap-x-7 gap-y-2 mt-4 mb-6 select-none max-w-lg text-center">
        <motion.span
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-base sm:text-2xl font-bold tracking-tight text-[#8B5CF6] font-sans"
        >
          Explore
        </motion.span>
        <span className="text-[#312E81] font-mono text-sm sm:text-base">•</span>
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="text-base sm:text-2xl font-bold tracking-tight text-[#6366F1] font-sans"
        >
          Learn
        </motion.span>
        <span className="text-[#312E81] font-mono text-sm sm:text-base">•</span>
        <motion.span
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-base sm:text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] font-sans flex items-center gap-1.5"
        >
          Build 🚀
        </motion.span>
      </div>

      {/* Dynamic changing code focus area */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="h-7 flex items-center justify-center font-mono text-xs text-[#94A3B8] gap-1.5 mb-8"
      >
        <Code size={13} className="text-[#6366F1]" />
        <span>Building clean web systems with</span>
        <span className="text-[#8B5CF6] font-bold border-b border-[#312E81] px-1 py-0.5 bg-[#0F172A] rounded transition-all duration-300">
          {rotationWords[activeWordIdx]}
        </span>
      </motion.div>

      {/* Subtext description */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
        className="max-w-xl text-center text-slate-400 text-sm sm:text-base md:text-md font-sans leading-relaxed mb-12"
      >
        Sharing knowledge about Web Development, Software Engineering and Modern Technologies. Learn algorithms, inspect system designs, and build serverless apps.
      </motion.p>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md px-4"
      >
        <button
          id="hero-view-latest-btn"
          onClick={() => scrollToSection('latest-articles')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#8B5CF6] text-sm font-bold text-white hover:bg-[#8B5CF6]/90 transition-all shadow-lg shadow-[#8B5CF6]/25 cursor-pointer group hover:scale-105 active:scale-95 duration-200"
        >
          <span>Read Latest Blogs</span>
          <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
        </button>

        <button
          id="hero-browse-categories-btn"
          onClick={() => scrollToSection('categories-section')}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F172A] text-sm font-semibold text-slate-200 hover:text-white hover:bg-[#0F172A]/80 transition-all border border-[#312E81] cursor-pointer hover:border-[#8B5CF6] hover:scale-105 active:scale-95 duration-200"
        >
          <span>Browse Categories</span>
          <ArrowDownRight size={15} className="text-slate-400 group-hover:rotate-45" />
        </button>
      </motion.div>

      {/* Small statistics layout */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1, delay: 1 }}
        className="w-full hidden md:flex items-center justify-center gap-12 mt-16 font-sans text-xs text-slate-500 select-none pb-4"
      >
        <div className="flex items-center gap-2">
          <Globe size={13} />
          <span>SEO OPTIMIZED CONTENT</span>
        </div>
        <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
        <div className="flex items-center gap-2">
          <Cpu size={13} />
          <span>LIGHTHOUSE SCORE 95+</span>
        </div>
        <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
        <div className="flex items-center gap-2">
          <Code size={13} />
          <span>100% TS CODEBASE</span>
        </div>
      </motion.div>
    </section>
  );
}
