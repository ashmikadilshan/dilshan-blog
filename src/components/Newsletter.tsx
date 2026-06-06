import React, { useState } from 'react';
import { Mail, CheckCircle2, Send, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Quick regex validation
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    // Simulate async subscription api call
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail('');
    }, 1200);
  };

  return (
    <section id="newsletter-section" className="my-16 select-none relative">
      {/* Background ambient orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative rounded-3xl border border-[#312E81] bg-gradient-to-tr from-[#0F172A] via-[#0F172A] to-[#070B17] p-6 md:p-10 text-center overflow-hidden shadow-2xl">
        <div className="max-w-2xl mx-auto">
          {/* Header Icon */}
          <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center mx-auto mb-5 text-[#8B5CF6]">
            <Mail size={18} />
          </div>

          <AnimatePresence mode="wait">
            {!subscribed ? (
              <motion.div
                key="subscribe-form"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 font-sans tracking-tight">
                  Stay Updated with Code Logs
                </h3>
                <p className="text-[#94A3B8] text-xs md:text-sm mb-8 leading-relaxed max-w-md mx-auto">
                  Subscribe to my personal journal. Receive notifications when I deploy new guides, open-source projects, and technical case studies.
                </p>

                {/* Submit Form */}
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    className="flex-1 px-4 py-3 bg-slate-950 border border-[#312E81] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-[#8B5CF6] font-sans shadow-inner disabled:opacity-60"
                  />
                  <button
                    id="newsletter-subscribe-btn"
                    type="submit"
                    disabled={loading}
                    className="px-5 py-3 rounded-xl bg-[#8B5CF6] hover:bg-[#8B5CF6]/90 text-white text-xs font-bold tracking-wide flex items-center justify-center gap-2 cursor-pointer hover:scale-105 active:scale-95 disabled:opacity-60 transition-all font-mono shadow-md shadow-[#8B5CF6]/20"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={13} className="animate-spin" />
                        <span>SUBSCRIBING...</span>
                      </>
                    ) : (
                      <>
                        <span>SUBSCRIBE</span>
                        <Send size={12} />
                      </>
                    )}
                  </button>
                </form>

                {errorMsg && (
                  <p className="text-rose-400 text-[10px] sm:text-xs font-mono mt-3">
                    {errorMsg}
                  </p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="success-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="py-6 flex flex-col items-center"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-1">
                  You are Subscribed!
                </h3>
                <p className="text-slate-400 text-xs md:text-sm">
                  Thanks for connecting with Dilshan Blogs. Look forward to high-grade technical releases.
                </p>
                <button
                  onClick={() => setSubscribed(false)}
                  className="mt-6 text-[10px] font-mono tracking-wider text-[#8B5CF6] hover:text-white uppercase cursor-pointer"
                >
                  Reset Form
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
