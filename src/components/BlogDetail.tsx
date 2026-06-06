import React, { useState, useEffect } from 'react';
import { BlogPost } from '../types/blog';
import { BLOG_POSTS } from '../content/blogs';
import { MarkdownRenderer } from './MarkdownRenderer';
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Linkedin, Mail, Copy, Check, ChevronUp, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BlogDetailProps {
  post: BlogPost;
  onBack: () => void;
  onPostSelect: (post: BlogPost) => void;
}

export function BlogDetail({ post, onBack, onPostSelect }: BlogDetailProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Dynamic Scroll Progress Indicator and Back-to-Top trigger
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    // Smooth scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [post.id]);

  // Dynamically compile a Table of Contents by tracking h2 headings (starting with "## ")
  const getTableOfContents = (contentStr: string) => {
    const lines = contentStr.split('\n');
    const tocItems: { text: string; id: string }[] = [];

    lines.forEach((line) => {
      if (line.trim().startsWith('## ')) {
        const text = line.trim().slice(3);
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        tocItems.push({ text, id });
      }
    });

    return tocItems;
  };

  const toc = getTableOfContents(post.content);

  const handleShareCopy = () => {
    // Generate simulated self-referential article links
    const shareUrl = `${window.location.origin}/#blog-${post.id}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleTocClick = (headerId: string) => {
    // Match headers which we render with matched IDs
    // Since our custom render handles header mapping, we can locate them by finding their text
    const elements = document.getElementsByTagName('h2');
    for (let i = 0; i < elements.length; i++) {
      const el = elements[i] as HTMLElement;
      if (el.textContent?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') === headerId) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        break;
      }
    }
  };

  // Find index of standard post in total database to handle paginations
  const postIndex = BLOG_POSTS.findIndex((p) => p.id === post.id);
  const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
  const nextPost = postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : null;

  // Compile Related Posts (exclude active post, prioritize identical category or tag overlaps)
  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id && p.category === post.category)
    .slice(0, 2);

  return (
    <div id="blog-detail-view" className="py-8 relative">
      {/* 1. Global Reading Progress Bar fixed to top of view */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-slate-900/60 z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-cyan-400 rounded-r-full transition-all duration-100 font-bold"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Back Button Action */}
      <div className="mb-8 flex items-center justify-between">
        <button
          id="detail-back-button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#94A3B8] hover:text-white bg-[#0F172A] hover:bg-[#312E81]/35 border border-[#312E81] px-4 py-2 rounded-xl transition-all cursor-pointer shadow-lg active:scale-95"
        >
          <ArrowLeft size={14} />
          <span>Back to Articles</span>
        </button>

        <span className="text-xs text-slate-500 font-mono select-none">
          PUBLICATION ID: #{post.id}
        </span>
      </div>

      {/* Article Cover & Title Header */}
      <header className="mb-12 relative rounded-3xl overflow-hidden border border-[#312E81] bg-[#0F172A] shadow-2xl">
        {/* Cover Aspect */}
        <div className="relative w-full h-[250px] md:h-[420px] select-none bg-slate-950">
          <div className="absolute inset-0 bg-gradient-to-t from-[#070B17] via-[#070B17]/20 to-transparent z-10" />
          <img
            src={post.coverImage}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover absolute inset-0"
          />
          {/* Tag badge overlay */}
          <div className="absolute top-6 left-6 z-20">
            <span className="px-3.5 py-1.5 rounded-lg bg-[#8B5CF6] prose-none text-[9.5px] font-mono font-extrabold uppercase tracking-widest text-white shadow-xl shadow-[#8B5CF6]/20">
              {post.category}
            </span>
          </div>
        </div>

        {/* Floating details overlay card */}
        <div className="p-6 md:p-10 relative z-20 -mt-16 md:-mt-24">
          <div className="bg-[#0F172A]/90 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-[#312E81] shadow-2xl max-w-4xl">
            {/* Meta tags inline */}
            <div className="flex flex-wrap items-center gap-4 text-[10px] md:text-xs font-mono text-[#94A3B8] mb-4 select-none">
              <div className="flex items-center gap-1.5">
                <Calendar size={13} className="text-[#8B5CF6]" />
                <span>{post.date}</span>
              </div>
              <span className="text-[#312E81]">•</span>
              <div className="flex items-center gap-1.5">
                <Clock size={13} className="text-[#8B5CF6]" />
                <span>{post.readingTime}</span>
              </div>
              <span className="text-slate-700">•</span>
              <div className="flex items-center gap-1.5 select-all">
                <BookOpen size={13} className="text-cyan-400" />
                <span>BY {post.author.name.toUpperCase()}</span>
              </div>
            </div>

            {/* Main title */}
            <h1 className="text-2xl md:text-4.5xl font-extrabold tracking-tight text-white mb-6 font-sans leading-tight">
              {post.title}
            </h1>

            {/* Author layout inline */}
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-slate-700"
              />
              <div>
                <span className="text-xs font-bold text-white block">
                  Written by {post.author.name}
                </span>
                <span className="text-[10px] text-slate-400 font-mono block">
                  {post.author.role} • SE Undergraduate
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Structural split: Content + Sidebar */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left: Article Core Content */}
        <main className="w-full lg:w-3/4 bg-[#0F172A]/30 border border-slate-900/40 p-6 md:p-9 rounded-2xl relative">
          <MarkdownRenderer content={post.content} />

          {/* Share links footer panel inside active document views */}
          <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded text-[10px] font-mono bg-slate-900 text-slate-400 select-all"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 select-none">
              <span className="text-xs text-slate-500 font-mono">SHARE ARTICLE:</span>
              <button
                onClick={handleShareCopy}
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:border-violet-500/20 cursor-pointer active:scale-95 transition-all"
                title="Copy Link"
              >
                {copiedShare ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white"
                title="Share on Twitter"
              >
                <Twitter size={14} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white"
                title="Share on LinkedIn"
              >
                <Linkedin size={14} />
              </a>
              <a
                href={`mailto:?subject=${encodeURIComponent(post.title)}`}
                className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white"
                title="Share via Email"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>
        </main>

        {/* Right Sidebar panel (TOC and quick credentials metadata) */}
        <aside className="w-full lg:w-1/4 space-y-8 select-none">
          {/* Table of Contents sidebar module */}
          {toc.length > 0 && (
            <div className="p-5 bg-[#0F172A] border border-[#312E81] rounded-2xl shadow-xl sticky top-28">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#8B5CF6] mb-4 flex items-center gap-2">
                <BookOpen size={13} />
                <span>Table of Contents</span>
              </h4>
              <ul className="space-y-3 font-sans text-xs">
                {toc.map((item, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleTocClick(item.id)}
                      className="text-[#94A3B8] hover:text-[#8B5CF6] text-left cursor-pointer transition-colors block w-full leading-relaxed"
                    >
                      <span className="text-[#8B5CF6] font-bold mr-1.5">{idx + 1}.</span>
                      {item.text}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quick Newsletter sub-modal under TOC */}
          <div className="p-5 bg-gradient-to-b from-[#0F172A] to-[#070B17] border border-[#312E81] rounded-2xl relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#8B5CF6]/5 rounded-full blur-2xl" />
            <h4 className="text-xs font-bold font-sans text-white uppercase tracking-wider mb-2">
              Stay Updated
            </h4>
            <p className="text-[#94A3B8] text-[11px] leading-relaxed mb-4">
              Get notified of advanced code logs and university projects in software engineering. No spam.
            </p>
            <input
              type="email"
              placeholder="Enter email address"
              className="w-full px-3 py-2 text-[11px] bg-slate-950 border border-[#312E81] rounded-lg text-white mb-2 focus:ring-1 focus:ring-[#8B5CF6] outline-none"
            />
            <button className="w-full py-2 bg-[#8B5CF6] hover:bg-[#8B5CF6]/95 text-[10px] font-bold tracking-wider uppercase rounded-lg text-white font-mono active:scale-95 transition-all cursor-pointer">
              Connect Journal
            </button>
          </div>
        </aside>
      </div>

      {/* Prev / Next Article Actions floor */}
      <nav id="related-posts-navigator" className="mt-16 pt-8 border-t border-[#312E81]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Previous */}
          {prevPost ? (
            <button
              onClick={() => onPostSelect(prevPost)}
              className="group p-5 text-left rounded-2xl bg-[#0F172A] border border-[#312E81] hover:border-[#8B5CF6]/25 transition-all text-slate-300 hover:text-white cursor-pointer select-none"
            >
              <span className="text-[10px] font-mono tracking-wider text-[#94A3B8] uppercase flex items-center gap-1.5 mb-2.5">
                <ChevronLeft size={12} className="group-hover:-translate-x-1 transition-transform" />
                <span>PREVIOUS ARTICLE</span>
              </span>
              <span className="text-xs font-bold line-clamp-1 block leading-snug">
                {prevPost.title}
              </span>
            </button>
          ) : (
            <div className="p-5 rounded-2xl bg-[#0F172A]/20 border border-[#312E81]/40 opacity-40 select-none">
              <span className="text-[10px] font-mono tracking-wider text-slate-600 uppercase block mb-1">
                PREVIOUS ARTICLE
              </span>
              <span className="text-xs font-semibold text-slate-500">First publication reached</span>
            </div>
          )}

          {/* Next */}
          {nextPost ? (
            <button
              onClick={() => onPostSelect(nextPost)}
              className="group p-5 text-right rounded-2xl bg-[#0F172A] border border-[#312E81] hover:border-[#8B5CF6]/25 transition-all text-slate-300 hover:text-white cursor-pointer select-none"
            >
              <span className="text-[10px] font-mono tracking-wider text-[#94A3B8] uppercase flex items-center justify-end gap-1.5 mb-2.5">
                <span>NEXT ARTICLE</span>
                <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-xs font-bold line-clamp-1 block leading-snug">
                {nextPost.title}
              </span>
            </button>
          ) : (
            <div className="p-5 rounded-2xl bg-[#0F172A]/20 border border-[#312E81]/40 opacity-40 select-none text-right">
              <span className="text-[10px] font-mono tracking-wider text-slate-600 uppercase block mb-1">
                NEXT ARTICLE
              </span>
              <span className="text-xs font-semibold text-slate-500">Latest publication reached</span>
            </div>
          )}
        </div>
      </nav>

      {/* Related articles layout */}
      {relatedPosts.length > 0 && (
        <div className="mt-16 pt-12 border-t border-[#312E81]/25 select-none">
          <div className="flex items-center gap-2 mb-8">
            <span className="w-1.5 h-6 bg-[#6366F1] rounded" />
            <h4 className="text-base font-extrabold text-white tracking-wider font-sans">
              Related Publications
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((rPost) => (
              <div
                key={rPost.id}
                onClick={() => onPostSelect(rPost)}
                className="group p-4 bg-[#0F172A] border border-[#312E81] hover:border-[#8B5CF6]/35 rounded-xl flex gap-4 cursor-pointer hover:-translate-y-0.5 transition-all"
              >
                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={rPost.coverImage}
                    alt={rPost.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-300"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-[9px] font-mono font-bold text-[#8B5CF6] uppercase tracking-widest mb-1">
                    {rPost.category}
                  </span>
                  <h5 className="text-xs font-bold text-white line-clamp-1 group-hover:text-[#8B5CF6] transition-colors mb-2">
                    {rPost.title}
                  </h5>
                  <div className="flex items-center gap-2 text-[9px] font-mono text-[#94A3B8]">
                    <span>{rPost.date}</span>
                    <span>•</span>
                    <span>{rPost.readingTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Back to top float controller */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-xl bg-[#8B5CF6] border border-[#8B5CF6]/85 text-white flex items-center justify-center shadow-lg hover:bg-[#8B5CF6]/90 transition-all cursor-pointer hover:-translate-y-1 active:scale-95"
            title="Back to Top"
          >
            <ChevronUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
