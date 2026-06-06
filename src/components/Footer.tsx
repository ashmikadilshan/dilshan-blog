import React from 'react';
import { Github, Linkedin, Mail, ArrowUpCircle } from 'lucide-react';

interface FooterProps {
  setActivePage: (p: string) => void;
  setSelectedCategory: (c: string | null) => void;
}

export function Footer({ setActivePage, setSelectedCategory }: FooterProps) {
  const handleNavClick = (page: string) => {
    setActivePage(page);
    setSelectedCategory(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="border-t border-[#312E81] py-12 bg-[#0F172A]/40 mt-16 select-none text-xs text-[#94A3B8] font-sans">
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Copyright */}
        <div className="text-center md:text-left space-y-1">
          <span className="font-bold block text-sm text-white font-sans">
            Dilshan Blogs
          </span>
          <span className="block font-mono text-[10px] text-[#94A3B8]">
            © 2026 Dilshan Blogs. All rights reserved.
          </span>
        </div>

        {/* Center: Quick Links */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => handleNavClick('home')}
            className="hover:text-[#8B5CF6] transition-colors cursor-pointer text-[11px] font-medium tracking-wide uppercase font-mono"
          >
            Latest Posts
          </button>
          <button
            onClick={() => {
              setActivePage('home');
              const categoriesSec = document.getElementById('categories-section');
              if (categoriesSec) {
                categoriesSec.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="hover:text-[#8B5CF6] transition-colors cursor-pointer text-[11px] font-medium tracking-wide uppercase font-mono"
          >
            Categories
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="hover:text-[#8B5CF6] transition-colors cursor-pointer text-[11px] font-medium tracking-wide uppercase font-mono"
          >
            About
          </button>
        </div>

        {/* Right Side: Links & Social */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/ashmikadilshan6"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-lg bg-[#0F172A] border border-[#312E81] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#8B5CF6]/40 transition-all cursor-pointer"
            title="GitHub"
          >
            <Github size={14} />
          </a>
          <a
            href="https://linkedin.com/in"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg bg-[#0F172A] border border-[#312E81] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#8B5CF6]/40 transition-all cursor-pointer"
            title="LinkedIn"
          >
            <Linkedin size={14} />
          </a>
          <a
            href="mailto:ashmikadilshan6@gmail.com"
            className="w-8 h-8 rounded-lg bg-[#0F172A] border border-[#312E81] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#8B5CF6]/40 transition-all cursor-pointer"
            title="Email"
          >
            <Mail size={14} />
          </a>
          
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-8 h-8 rounded-lg bg-[#0F172A] border border-[#312E81] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#8B5CF6]/40 transition-all cursor-pointer"
            title="Back to Top"
          >
            <ArrowUpCircle size={14} className="text-[#8B5CF6]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
