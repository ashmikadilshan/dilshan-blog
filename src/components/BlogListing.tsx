import React from 'react';
import { BlogPost } from '../types/blog';
import { Search, Calendar, Clock, ArrowRight, X, Sparkles, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BlogListingProps {
  posts: BlogPost[];
  onPostSelect: (post: BlogPost) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (c: string | null) => void;
  selectedTag: string | null;
  setSelectedTag: (t: string | null) => void;
}

export function BlogListing({
  posts,
  onPostSelect,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  selectedTag,
  setSelectedTag,
}: BlogListingProps) {
  // Live filter based on searches, categories, and tags
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory ? post.category === selectedCategory : true;
    const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;

    return matchesSearch && matchesCategory && matchesTag;
  });

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedTag(null);
  };

  // Extract list of all unique tags for auxiliary quick filters
  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags))).slice(0, 10);

  return (
    <div id="latest-articles" className="py-12 border-t border-indigo-950/20">
      {/* Header Controls panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-6 bg-[#8B5CF6] rounded" />
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white font-sans">
              All Publications
            </h2>
          </div>
          <p className="text-[#94A3B8] text-xs md:text-sm">
            Instant filtering across software engineering articles, guides, and labs.
          </p>
        </div>

        {/* Live Search Input Panel */}
        <div className="relative w-full md:w-80">
          <span className="absolute left-3 top-3.5 text-[#94A3B8]">
            <Search size={15} />
          </span>
          <input
            id="blog-search-input"
            type="text"
            placeholder="Search by title, tag, category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-9 py-2.5 bg-[#0F172A] border border-[#312E81] rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#8B5CF6] font-sans shadow-md"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-3 text-slate-400 hover:text-white cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Auxiliary Tag Filter Cloud */}
      <div id="tag-cloud" className="flex flex-wrap items-center gap-2 mb-8 select-none">
        <span className="text-xs text-[#94A3B8] font-mono flex items-center gap-1.5 mr-2">
          <Filter size={11} className="text-[#6366F1]" /> POPULAR TAGS:
        </span>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
            className={`px-3 py-1.5 rounded-full text-[10px] font-mono tracking-wider transition-all cursor-pointer ${
              selectedTag === tag
                ? 'bg-[#8B5CF6] text-white font-bold shadow-md shadow-[#8B5CF6]/10'
                : 'bg-[#0F172A] text-slate-300 hover:text-white hover:bg-[#312E81]/30 border border-[#312E81]'
            }`}
          >
            #{tag}
          </button>
        ))}
        {(selectedCategory || selectedTag || searchQuery) && (
          <button
            onClick={handleClearFilters}
            className="px-3 py-1.5 rounded-full text-[10px] font-sans font-semibold text-rose-400 hover:text-white bg-rose-950/20 hover:bg-rose-600 transition-all cursor-pointer flex items-center gap-1"
          >
            <X size={10} /> Clear All
          </button>
        )}
      </div>

      {/* Active Filter Description line */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {selectedCategory && (
          <span className="px-2.5 py-1 rounded-md bg-[#0F172A] border border-[#312E81] text-xs text-indigo-300">
            Category: <strong>{selectedCategory}</strong>
          </span>
        )}
        {selectedTag && (
          <span className="px-2.5 py-1 rounded-md bg-[#0F172A] border border-[#312E81] text-xs text-violet-300">
            Tag: <strong>#{selectedTag}</strong>
          </span>
        )}
        {searchQuery && (
          <span className="px-2.5 py-1 rounded-md bg-[#0F172A] border border-[#312E81] text-xs text-slate-300">
            Search: <strong>"{searchQuery}"</strong>
          </span>
        )}
      </div>

      {/* Blog Cards Grid */}
      <AnimatePresence mode="popLayout">
        {filteredPosts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {filteredPosts.map((post) => (
              <motion.article
                layout
                id={`article-card-${post.id}`}
                key={post.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => onPostSelect(post)}
                className="group flex flex-col h-full rounded-2xl bg-[#0F172A] border border-[#312E81] overflow-hidden shadow-xl hover:border-[#8B5CF6]/50 hover:shadow-violet-950/20 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                {/* Micro thumbnail */}
                <div className="relative w-full h-[180px] overflow-hidden select-none bg-slate-950">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500"
                  />
                  {/* Category overlay */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 rounded-md bg-black/40 backdrop-blur-md border border-white/10 text-[9px] font-mono font-bold tracking-wider uppercase text-violet-300 block">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Card Fields info */}
                <div className="p-5 flex flex-col flex-1">
                  {/* Date and Time read */}
                  <div className="flex items-center gap-3 text-[10px] font-mono text-[#94A3B8] mb-3 select-none">
                    <div className="flex items-center gap-1">
                      <Calendar size={11} className="text-[#8B5CF6]" />
                      <span>{post.date}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Clock size={11} className="text-[#8B5CF6]" />
                      <span>{post.readingTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold tracking-tight text-white mb-2 group-hover:text-[#8B5CF6] transition-colors duration-200 line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-[#94A3B8] text-xs leading-relaxed mb-5 line-clamp-3">
                    {post.description}
                  </p>

                  {/* Bottom details / Action link */}
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#312E81]">
                    <div className="flex items-center gap-2 select-none">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        referrerPolicy="no-referrer"
                        className="w-6.5 h-6.5 rounded-full object-cover border border-[#312E81]"
                      />
                      <span className="text-[10px] font-semibold text-slate-300">
                        {post.author.name}
                      </span>
                    </div>

                    <span
                      id={`read-link-${post.id}`}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8B5CF6] group-hover:text-violet-300 transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight size={11} className="group-hover:translate-x-1.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-16 text-center select-none"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-900 border border-[#312E81] flex items-center justify-center mx-auto mb-4 text-violet-400">
              <Sparkles size={20} className="animate-pulse" />
            </div>
            <h4 className="text-base font-bold text-white mb-1">No Articles Found</h4>
            <p className="text-slate-400 text-xs max-w-sm mx-auto mb-6">
              We couldn't locate any publications aligning with your active descriptors or queries. Try adjusting search queries.
            </p>
            <button
              onClick={handleClearFilters}
              className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-xs font-semibold text-white cursor-pointer active:scale-95 transition-all"
            >
              Reset Filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
