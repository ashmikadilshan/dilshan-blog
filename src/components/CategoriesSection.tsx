import React from 'react';
import { CATEGORIES } from '../content/blogs';
import { Atom, Code2, Cpu, GitBranch, Zap, FileJson, Server, Layers, Database, Coffee, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

// Dynamic icon matching map
const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Atom: Atom,
  Code2: Code2,
  Cpu: Cpu,
  GitBranch: GitBranch,
  Zap: Zap,
  FileJson: FileJson,
  Server: Server,
  Layers: Layers,
  Database: Database,
  Coffee: Coffee
};

interface CategoriesSectionProps {
  selectedCategory: string | null;
  setSelectedCategory: (c: string | null) => void;
}

export function CategoriesSection({ selectedCategory, setSelectedCategory }: CategoriesSectionProps) {
  
  const handleCategoryClick = (categoryName: string) => {
    // If clicking already selected, clear it. Else select it.
    setSelectedCategory(selectedCategory === categoryName ? null : categoryName);
    
    // Smooth scroll down to listings
    const target = document.getElementById('latest-articles');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories-section" className="py-16 border-t border-[#312E81]/25">
      <div className="flex items-center gap-2.5 mb-8">
        <div className="w-1.5 h-6 bg-gradient-to-b from-[#8B5CF6] to-[#6366F1] rounded-full" />
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-white font-sans">
            Categories & Specializations
          </h2>
          <p className="text-[#94A3B8] text-xs md:text-sm mt-1 select-none">
            Click on any topic label to inspect active publications in that subdomain.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {CATEGORIES.map((cat, idx) => {
          const IconComponent = iconMap[cat.icon] || Code2;
          const isSelected = selectedCategory === cat.name;

          return (
            <motion.button
              id={`cat-card-${cat.name}`}
              key={cat.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => handleCategoryClick(cat.name)}
              className={`group text-left p-5 rounded-2xl transition-all duration-300 border cursor-pointer select-none relative overflow-hidden ${
                isSelected
                  ? 'bg-[#8B5CF6]/10 border-[#8B5CF6] shadow-xl shadow-violet-950/30'
                  : 'bg-[#0F172A] border-[#312E81] hover:border-[#8B5CF6]/30 hover:bg-[#0F172A]/85 hover:-translate-y-0.5'
              }`}
            >
              {/* Abs hover indicator background glow */}
              <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Icon Row */}
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-xl border ${
                  isSelected 
                    ? 'bg-[#8B5CF6]/20 border-[#8B5CF6]/40 text-[#8B5CF6]'
                    : 'bg-[#070B17] border-[#312E81] text-[#8B5CF6] group-hover:text-[#6366F1]'
                }`}>
                  <IconComponent size={18} />
                </div>
                <ArrowUpRight size={14} className="text-[#94A3B8] group-hover:text-[#8B5CF6] transition-colors" />
              </div>

              {/* Title label */}
              <h3 className="text-xs font-bold font-sans text-white tracking-wide block uppercase mb-1">
                {cat.name}
              </h3>

              {/* Description */}
              <p className="text-[#94A3B8] text-[10px] leading-relaxed mb-3 line-clamp-2 select-none group-hover:text-slate-300 transition-colors">
                {cat.desc}
              </p>

              {/* Count indicator */}
              <span className="inline-block text-[9px] font-mono font-semibold px-2 py-0.5 rounded bg-black/40 border border-[#312E81] text-[#6366F1] group-hover:border-[#8B5CF6]/25">
                {cat.count} {cat.count === 1 ? 'article' : 'articles'}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
