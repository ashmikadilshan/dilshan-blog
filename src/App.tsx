import React, { useState, useEffect } from 'react';
import { BLOG_POSTS } from './content/blogs';
import { BlogPost } from './types/blog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedBlog } from './components/FeaturedBlog';
import { BlogListing } from './components/BlogListing';
import { CategoriesSection } from './components/CategoriesSection';
import { BlogDetail } from './components/BlogDetail';
import { AboutSection } from './components/AboutSection';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Rss, ArrowRight } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'about' | 'blog-detail'>('home');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Search & Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Theme support ('dark' as default per user request)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Sync theme modifications to DOM
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.backgroundColor = '#070B17';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#f8fafc';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handlePostSelect = (post: BlogPost) => {
    setSelectedPost(post);
    setActivePage('blog-detail');
    // Scroll smoothly to top on page switches
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLatest = () => {
    setActivePage('home');
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Locate the blog item marked as featured
  const featuredPost = BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];

  return (
    <div
      id="app-theme-wrapper"
      className={`min-h-screen transition-colors duration-300 font-sans tracking-tight leading-normal ${
        theme === 'dark'
          ? 'bg-[#070B17] text-white selection:bg-violet-600/30'
          : 'bg-[#f8fafc] text-slate-800 selection:bg-violet-500/25'
      }`}
    >
      {/* 1. Global sticky top banner or layout ornaments */}
      <div className="w-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500 text-white text-[10px] md:text-xs text-center py-1.5 px-4 font-mono font-semibold relative select-none tracking-widest uppercase shadow-md flex items-center justify-center gap-2">
        <Sparkles size={11} className="animate-spin animate-duration-3000" />
        <span>Welcome to Dilshan Blogs • Standard SEO Optimization Engaged</span>
      </div>

      {/* 2. Sticky blur-on-scroll Navigation Suite */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* 3. Central Application View bounds container */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 overflow-hidden">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              {/* Dynamic Header introduction */}
              <Hero />

              {/* Show Featured Article card only when filters are empty */}
              {!selectedCategory && !selectedTag && !searchQuery ? (
                <FeaturedBlog post={featuredPost} onPostSelect={handlePostSelect} />
              ) : (
                <div className="mt-8 text-xs font-mono text-slate-500 select-none">
                  *Featured article hidden during active query matches and listings filtering.
                </div>
              )}

              {/* Central Catalog list grid */}
              <BlogListing
                posts={BLOG_POSTS}
                onPostSelect={handlePostSelect}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedTag={selectedTag}
                setSelectedTag={setSelectedTag}
              />

              {/* Categories segment */}
              <CategoriesSection
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />

              {/* Newsletter subscription module */}
              <Newsletter />
            </motion.div>
          )}

          {activePage === 'blog-detail' && selectedPost && (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <BlogDetail
                post={selectedPost}
                onBack={handleBackToLatest}
                onPostSelect={handlePostSelect}
              />
            </motion.div>
          )}

          {activePage === 'about' && (
            <motion.div
              key="about-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <AboutSection />
              <Newsletter />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. Footer Module */}
      <Footer setActivePage={setActivePage} setSelectedCategory={setSelectedCategory} />
    </div>
  );
}
