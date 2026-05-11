"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ParticleBackground } from "./particle-background";
import { ArrowRight, Play } from "lucide-react";

export function HeroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-obsidian"
    >
      <ParticleBackground />

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-obsidian/50 via-transparent to-obsidian pointer-events-none" />
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-glow-cyan rounded-full blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-glow-purple rounded-full blur-3xl opacity-20 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-frosted-white border border-frosted-border text-sm font-medium text-electric-cyan">
            <span className="w-2 h-2 rounded-full bg-electric-cyan animate-pulse" />
            Available for Projects
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] mb-8"
        >
          I Build{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-neon-purple">
            AI-Powered
          </span>
          <br />
          Marketing Systems
          <br />
          <span className="text-white/60">That Grow Brands</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Precision-engineered automation, viral content strategies, and
          high-performance brand systems for founders who refuse to settle.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton
            href="#contact"
            variant="primary"
            icon={<ArrowRight size={18} />}
          >
            Book a Call
          </MagneticButton>

          <MagneticButton
            href="#portfolio"
            variant="secondary"
            icon={<Play size={18} />}
          >
            View Projects
          </MagneticButton>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
        >
          {[
            { value: "50+", label: "Brands Scaled" },
            { value: "10M+", label: "Reach Generated" },
            { value: "3x", label: "Avg. ROAS" },
            { value: "100%", label: "AI-Driven" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-3xl md:text-4xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-white/40 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 rounded-full bg-white/60"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

function MagneticButton({
  href,
  variant,
  children,
  icon,
}: {
  href: string;
  variant: "primary" | "secondary";
  children: React.ReactNode;
  icon: React.ReactNode;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0, 0)";
  };

  const baseStyles =
    "group relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-heading font-semibold text-sm uppercase tracking-wider transition-all duration-300 overflow-hidden";

  const variantStyles =
    variant === "primary"
      ? "bg-white text-obsidian hover:shadow-[0_0_40px_rgba(0,229,255,0.4)]"
      : "bg-frosted-white border border-frosted-border text-white hover:border-electric-cyan/50 hover:shadow-[0_0_30px_rgba(0,229,255,0.15)]";

  return (
    <a
      ref={ref}
      href={href}
      className={`${baseStyles} ${variantStyles}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: "transform 0.2s ease-out, box-shadow 0.3s ease" }}
      data-cursor-text="Open"
    >
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
        {icon}
      </span>
      {variant === "primary" && (
        <div className="absolute inset-0 bg-gradient-to-r from-electric-cyan to-neon-purple opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
      )}
    </a>
  );
}
