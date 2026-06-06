import React from 'react';
import { BlogPost } from '../types/blog';
import { Calendar, Clock, ArrowRight, Play, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface FeaturedBlogProps {
  post: BlogPost;
  onPostSelect: (post: BlogPost) => void;
}

export function FeaturedBlog({ post, onPostSelect }: FeaturedBlogProps) {
  if (!post) return null;

  return (
    <div id="featured-article-container" className="my-16">
      <div className="flex items-center gap-2.5 mb-6">
        <div className="w-2 h-6 bg-gradient-to-b from-[#8B5CF6] to-[#6366F1] rounded-full" />
        <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-white font-sans">
          Featured Article
        </h2>
      </div>

      <motion.article
        id={`featured-card-${post.id}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        onClick={() => onPostSelect(post)}
        className="group relative rounded-3xl overflow-hidden bg-[#0F172A] border border-[#312E81] shadow-2xl hover:border-[#8B5CF6]/50 transition-all duration-300 cursor-pointer flex flex-col lg:flex-row gap-0"
      >
        {/* Subtle hover background glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Left: Beautiful Cover Image */}
        <div className="w-full lg:w-1/2 relative min-h-[250px] lg:min-h-[400px] overflow-hidden">
          <div className="absolute inset-0 bg-slate-950/20 z-10" />
          <img
            src={post.coverImage}
            alt={post.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700 ease-out absolute inset-0"
          />
          {/* Cover Category tag indicator */}
          <div className="absolute top-4 left-4 z-20">
            <span className="px-3 py-1 rounded-full bg-[#8B5CF6] text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md shadow-lg shadow-violet-600/15">
              {post.category}
            </span>
          </div>
        </div>

        {/* Right: Rich Details */}
        <div className="w-full lg:w-1/2 p-6 md:p-10 flex flex-col justify-between relative z-20">
          <div>
            {/* Meta tags (Date & Reading Duration) */}
            <div className="flex items-center gap-4 text-[11px] font-mono text-[#94A3B8] mb-4 select-none">
              <div className="flex items-center gap-1.5">
                <Calendar size={13} className="text-[#8B5CF6]" />
                <span>{post.date}</span>
              </div>
              <span className="text-[#312E81]">•</span>
              <div className="flex items-center gap-1.5">
                <Clock size={13} className="text-[#8B5CF6]" />
                <span>{post.readingTime}</span>
              </div>
            </div>

            {/* Post Title */}
            <h3 className="text-xl md:text-3xl font-bold tracking-tight text-white mb-4 group-hover:text-[#8B5CF6] transition-colors duration-300 font-sans leading-tight">
              {post.title}
            </h3>

            {/* Short description */}
            <p className="text-[#94A3B8] text-sm md:text-base leading-relaxed mb-6 font-sans">
              {post.description}
            </p>
          </div>

          {/* Read More button & Author Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-auto pt-6 border-t border-[#312E81]">
            {/* Author */}
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                referrerPolicy="no-referrer"
                className="w-8.5 h-8.5 rounded-full object-cover border border-[#312E81]"
              />
              <div>
                <span className="text-xs font-semibold text-white block">
                  {post.author.name}
                </span>
                <span className="text-[10px] text-[#94A3B8] font-mono block">
                  {post.author.role}
                </span>
              </div>
            </div>

            {/* Primary reading link - styled as Sleek white-to-violet button */}
            <button
              id={`read-featured-btn-${post.id}`}
              className="px-4 py-2 bg-white text-black rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-[#8B5CF6] hover:text-white transition-all duration-300"
            >
              <span>Read More</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
