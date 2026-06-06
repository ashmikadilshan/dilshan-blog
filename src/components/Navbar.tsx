import React, { useState, useEffect } from 'react';
import { Search, Github, Linkedin, Sun, Moon, Mail, Menu, X, Code } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activePage: string;
  setActivePage: (p: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (c: string | null) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export function Navbar({
  activePage,
  setActivePage,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  theme,
  toggleTheme
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: string) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    if (page === 'home') {
      setSelectedCategory(null);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchOpen(false);
  };

  return (
    <nav
      id="main-navbar"
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#070B17]/85 backdrop-blur-md border-[#312E81]/50 py-3 shadow-lg shadow-violet-950/10'
          : 'bg-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Left Side: Brand Logo */}
        <button
          id="navbar-brand-logo"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 group text-left cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#8B5CF6] to-[#6366F1] flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform duration-300">
            <Code size={18} className="text-white" />
          </div>
          <div>
            <span className="font-sans text-lg font-bold tracking-tight text-white block group-hover:text-[#8B5CF6] transition-colors">
              Dilshan Blogs
            </span>
            <span className="text-[10px] text-[#8B5CF6] font-mono tracking-widest block uppercase">
              Undergrad Dev
            </span>
          </div>
        </button>

        {/* Center: Desktop Navigation Links */}
        <div id="desktop-nav-links" className="hidden md:flex items-center gap-1.5 bg-slate-900/40 p-1 rounded-full border border-slate-800/60 shadow-inner">
          <button
            id="nav-link-latest"
            onClick={() => handleNavClick('home')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
              activePage === 'home' && !selectedCategory
                ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/30'
            } cursor-pointer`}
          >
            Latest
          </button>
          <button
            id="nav-link-categories"
            onClick={() => {
              handleNavClick('home');
              const categoriesSec = document.getElementById('categories-section');
              if (categoriesSec) {
                categoriesSec.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-4 py-1.5 rounded-full text-xs font-medium tracking-wide text-slate-300 hover:text-white hover:bg-slate-800/30 transition-all cursor-pointer"
          >
            Categories
          </button>
          <button
            id="nav-link-about"
            onClick={() => handleNavClick('about')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
              activePage === 'about'
                ? 'bg-[#8B5CF6] text-white shadow-md shadow-[#8B5CF6]/20 font-semibold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/30'
            } cursor-pointer`}
          >
            About
          </button>
        </div>

        {/* Right Side: Tools & Social Links */}
        <div id="desktop-tools" className="hidden md:flex items-center gap-4">
          {/* Dynamic Search Box */}
          <div className="relative flex items-center">
            <AnimatePresence>
              {searchOpen && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 180, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-3.5 py-1.5 rounded-lg bg-[#0F172A] border border-[#312E81] text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#8B5CF6] font-sans mr-2"
                  autoFocus
                />
              )}
            </AnimatePresence>
            <button
              id="search-toggle-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/40 transition-colors cursor-pointer"
              title="Search"
            >
              <Search size={17} />
            </button>
          </div>

          <span className="w-[1px] h-4 bg-slate-800" />

          {/* Icon Link: GitHub */}
          <a
            id="nav-github-link"
            href="https://github.com/ashmikadilshan6"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/40 transition-colors cursor-pointer"
            title="GitHub"
          >
            <Github size={17} />
          </a>

          {/* Icon Link: LinkedIn */}
          <a
            id="nav-linkedin-link"
            href="https://linkedin.com/in"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/40 transition-colors cursor-pointer"
            title="LinkedIn"
          >
            <Linkedin size={17} />
          </a>

          {/* Theme Toggle Button */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/40 transition-colors cursor-pointer"
            title={theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
          >
            {theme === 'dark' ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} className="text-[#8B5CF6]" />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Quick theme toggle */}
          <button
            id="theme-toggle-mobile"
            onClick={toggleTheme}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} className="text-indigo-400" />}
          </button>

          {/* Mobile hamburger menu */}
          <button
            id="mobile-drawer-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation Panels */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#070B17] border-b border-[#312E81] overflow-hidden"
          >
            <div className="px-4 py-5 flex flex-col gap-4">
              {/* Search input mobile */}
              <div className="relative">
                <Search size={15} className="absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-violet-500"
                />
              </div>

              {/* Navigation list */}
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => handleNavClick('home')}
                  className={`px-3 py-2 rounded-lg text-sm text-left ${
                    activePage === 'home' && !selectedCategory ? 'bg-violet-950/40 text-violet-400 font-semibold border-l-2 border-violet-500' : 'text-slate-300 hover:bg-slate-900/60'
                  }`}
                >
                  Latest Posts
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    const categoriesSec = document.getElementById('categories-section');
                    if (categoriesSec) {
                      categoriesSec.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="px-3 py-2 rounded-lg text-sm text-left text-slate-300 hover:bg-slate-900/60"
                >
                  Categories
                </button>
                <button
                  onClick={() => handleNavClick('about')}
                  className={`px-3 py-2 rounded-lg text-sm text-left ${
                    activePage === 'about' ? 'bg-violet-950/40 text-violet-400 font-semibold border-l-2 border-violet-500' : 'text-slate-300 hover:bg-slate-900/60'
                  }`}
                >
                  About Dilshan
                </button>
              </div>

              <span className="w-full h-[1px] bg-slate-900" />

              {/* Social profiles lists */}
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-500">Connect:</span>
                <a
                  href="https://github.com/ashmikadilshan6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white"
                >
                  <Github size={15} />
                </a>
                <a
                  href="https://linkedin.com/in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white"
                >
                  <Linkedin size={15} />
                </a>
                <a
                  href="mailto:ashmikadilshan6@gmail.com"
                  className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white"
                >
                  <Mail size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
