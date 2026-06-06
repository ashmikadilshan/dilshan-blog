import React from 'react';
import { SKILLS_LIST } from '../content/blogs';
import { Github, Linkedin, Mail, ArrowRight, Award, GraduationCap, MapPin, ClipboardCheck, Code2 } from 'lucide-react';
import { motion } from 'motion/react';

export function AboutSection() {
  return (
    <div id="about-portfolio-section" className="py-8">
      {/* Decorative Top header */}
      <div className="flex items-center gap-2.5 mb-10 select-none">
        <span className="w-1.5 h-6 bg-gradient-to-b from-[#8B5CF6] to-[#6366F1] rounded-full" />
        <h2 className="text-xl md:text-2.5xl font-extrabold tracking-tight text-white font-sans">
          About Dilshan
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Visual Avatar & Core Metadata (Span 4) */}
        <div className="lg:col-span-4 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative w-48 h-48 md:w-56 md:h-56 rounded-3xl overflow-hidden p-1.5 bg-gradient-to-tr from-[#8B5CF6] via-[#6366F1] to-cyan-400 shadow-2xl mb-6 group select-none"
          >
            <div className="w-full h-full rounded-2.5xl overflow-hidden bg-slate-950 relative">
              <img
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=60"
                alt="Dilshan Profile"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-100 group-hover:scale-104 transition-transform duration-500 absolute inset-0"
              />
            </div>
            {/* Visual halo glow */}
            <div className="absolute inset-0 rounded-3xl bg-[#8B5CF6]/10 opacity-0 group-hover:opacity-100 transition-opacity blur duration-300 pointer-events-none" />
          </motion.div>

          <h3 className="text-lg md:text-xl font-bold text-white mb-1">
            Dilshan
          </h3>
          <p className="text-xs text-[#8B5CF6] font-mono tracking-wider uppercase mb-4">
            Software Engineering Undergraduate
          </p>

          {/* Inline location / education stamps */}
          <div className="space-y-2 mb-6 font-sans text-xs text-[#94A3B8] select-none">
            <div className="flex items-center justify-center gap-1.5">
              <MapPin size={13} className="text-[#8B5CF6]" />
              <span>Colombo, Sri Lanka</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <GraduationCap size={13} className="text-[#8B5CF6]" />
              <span>BSc (Hons) in Software Engineering</span>
            </div>
          </div>

          <span className="w-full h-[1px] bg-[#312E81]/30 my-2 block" />

          {/* Social Profiles Row */}
          <div className="flex items-center justify-center gap-3 mt-4 select-none">
            <a
              href="https://github.com/ashmikadilshan6"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-[#0F172A] border border-[#312E81] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#8B5CF6]/40 active:scale-95 transition-all"
              title="GitHub"
            >
              <Github size={17} />
            </a>
            <a
              href="https://linkedin.com/in"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-[#0F172A] border border-[#312E81] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#8B5CF6]/40 active:scale-95 transition-all"
              title="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a
              href="mailto:ashmikadilshan6@gmail.com"
              className="w-10 h-10 rounded-xl bg-[#0F172A] border border-[#312E81] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#8B5CF6]/40 active:scale-95 transition-all"
              title="Email"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        {/* Right Column: Bio Tab and Skills Checklist (Span 8) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Bio card */}
          <div className="p-6 md:p-8 bg-[#0F172A] border border-[#312E81] rounded-3xl backdrop-blur-md shadow-xl">
            <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-[#8B5CF6] mb-4 flex items-center gap-2 select-none">
              <Award size={14} className="text-[#8B5CF6]" />
              <span>Bio & Mission Statement</span>
            </h4>
            <p className="text-slate-200 text-sm md:text-md leading-relaxed mb-6 font-sans">
              Software Engineering Undergraduate passionate about Web Development, Java, Spring Boot, React and Modern Technologies. 
              Active in code building, database scaling, open-source architectures, and publishing learning labs.
            </p>
            <p className="text-[#94A3B8] text-xs md:text-sm leading-relaxed mb-5 font-sans">
              I love mapping structural solutions to real-world deployment equations. 
              My blog serves as a secondary directory mapping personal system discoveries, compiler diagnostics, and interview readiness tips to assist peer engineering tracks.
            </p>

            <div className="inline-flex items-center gap-1.5 text-xs text-[#6366F1] font-mono select-none">
              <span>Status:</span>
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/20 text-emerald-400 border border-emerald-900/30 font-bold">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" /> OPEN TO INTERNSHIPS & COLLABORATION
              </span>
            </div>
          </div>

          {/* Skills checklist board */}
          <div className="p-6 md:p-8 bg-[#0F172A] border border-[#312E81] rounded-3xl shadow-xl">
            <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-[#8B5CF6] mb-6 flex items-center gap-2 select-none">
              <ClipboardCheck size={14} className="text-[#8B5CF6]" />
              <span>Core Specializations</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 select-all">
              {SKILLS_LIST.map((group, groupIdx) => (
                <div key={groupIdx} className="space-y-4">
                  <h5 className="text-[11px] font-bold font-mono tracking-wider text-[#94A3B8] select-none pb-2 border-b border-[#312E81]/40 uppercase">
                    {group.category}
                  </h5>
                  <div className="flex flex-col gap-2">
                    {group.items.map((skill, skillIdx) => (
                      <div key={skillIdx} className="flex items-center gap-2">
                        <Code2 size={12} className="text-[#8B5CF6] flex-shrink-0" />
                        <span className="text-xs font-medium text-slate-300">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
