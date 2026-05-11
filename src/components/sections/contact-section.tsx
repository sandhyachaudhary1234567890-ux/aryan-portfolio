"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Calendar, Mail, MessageSquare } from "lucide-react";

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 px-6 bg-obsidian overflow-hidden"
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-glow-cyan rounded-full blur-3xl opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left: Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="text-electric-cyan font-heading text-sm uppercase tracking-[0.2em] mb-4 block">
                Get In Touch
              </span>
              <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight mb-8">
                Let&apos;s Build{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-neon-purple">
                  Something
                </span>{" "}
                Extraordinary
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <p className="text-white/50 leading-relaxed text-lg">
                Ready to transform your brand with AI-powered systems? Book a
                strategy call or send a message. I typically respond within 24
                hours.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-frosted-white border border-frosted-border">
                  <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 flex items-center justify-center">
                    <Calendar size={20} className="text-electric-cyan" />
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-white">
                      Strategy Call
                    </div>
                    <div className="text-sm text-white/40">
                      30-minute discovery session
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-frosted-white border border-frosted-border">
                  <div className="w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center">
                    <Mail size={20} className="text-neon-purple" />
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-white">
                      Email
                    </div>
                    <div className="text-sm text-white/40">
                      hello@aryanchaudhary.com
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-frosted-white border border-frosted-border">
                  <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 flex items-center justify-center">
                    <MessageSquare size={20} className="text-electric-cyan" />
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-white">
                      Response Time
                    </div>
                    <div className="text-sm text-white/40">
                      Within 24 hours
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="p-8 md:p-10 rounded-3xl bg-vantablack border border-frosted-border">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-5 py-4 rounded-xl bg-frosted-white border border-frosted-border text-white placeholder:text-white/30 focus:outline-none focus:border-electric-cyan/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-5 py-4 rounded-xl bg-frosted-white border border-frosted-border text-white placeholder:text-white/30 focus:outline-none focus:border-electric-cyan/50 transition-colors"
                    placeholder="you@company.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/60 mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-5 py-4 rounded-xl bg-frosted-white border border-frosted-border text-white placeholder:text-white/30 focus:outline-none focus:border-electric-cyan/50 transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className="group relative w-full py-4 rounded-xl bg-white text-obsidian font-heading font-semibold text-sm uppercase tracking-wider overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,229,255,0.3)] disabled:opacity-70"
                  data-cursor-text="Send"
                >
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center justify-center gap-2"
                      >
                        <CheckCircle size={18} className="text-green-600" />
                        Message Sent
                      </motion.span>
                    ) : (
                      <motion.span
                        key="send"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center justify-center gap-2"
                      >
                        Send Message
                        <Send
                          size={16}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-32 pt-12 border-t border-frosted-border text-center"
        >
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} Aryan Chaudhary. All rights
            reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
