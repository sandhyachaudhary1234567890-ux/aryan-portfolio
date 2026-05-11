"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Tilt from "react-parallax-tilt";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, Nexus AI",
    content:
      "Aryan transformed our entire marketing operation. The AI systems he built reduced our CAC by 70% while scaling revenue 4x. Absolute game-changer.",
    avatar: "SC",
  },
  {
    name: "Marcus Johnson",
    role: "Founder, Velox Labs",
    content:
      "The precision and speed of execution is unmatched. Our viral campaign generated 5M impressions in two weeks. Best investment we made.",
    avatar: "MJ",
  },
  {
    name: "Elena Rodriguez",
    role: "CMO, Prism Ventures",
    content:
      "Working with Aryan feels like having a tactical marketing OS. Everything is automated, optimized, and delivers results beyond expectations.",
    avatar: "ER",
  },
  {
    name: "David Park",
    role: "Co-founder, Quantum Growth",
    content:
      "The brand system Aryan architected for us became the foundation of our $20M Series A. His strategic thinking is on another level.",
    avatar: "DP",
  },
  {
    name: "Aisha Patel",
    role: "Director, Apex Media",
    content:
      "We went from manual everything to a fully autonomous content pipeline. 10x output, better quality, and our team can focus on strategy.",
    avatar: "AP",
  },
  {
    name: "James Wilson",
    role: "CEO, Stellar Brands",
    content:
      "Aryan doesn&apos;t just deliver campaigns. He delivers competitive advantages. Our market share grew 35% in 6 months.",
    avatar: "JW",
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const firstRow = testimonials.slice(0, 3);
  const secondRow = testimonials.slice(3, 6);

  return (
    <section
      id="testimonials"
      ref={ref}
      className="relative py-32 bg-obsidian overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-electric-cyan font-heading text-sm uppercase tracking-[0.2em] mb-4 block">
            Testimonials
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight">
            Client{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-neon-purple">
              Results
            </span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee rows */}
      <div className="space-y-6">
        <div className="relative overflow-hidden">
          <div className="flex gap-6 animate-marquee">
            {[...firstRow, ...firstRow].map((t, i) => (
              <TestimonialCard key={`r1-${i}`} testimonial={t} />
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex gap-6 animate-marquee-reverse">
            {[...secondRow, ...secondRow].map((t, i) => (
              <TestimonialCard key={`r2-${i}`} testimonial={t} />
            ))}
          </div>
        </div>
      </div>

      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-obsidian to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-obsidian to-transparent z-10 pointer-events-none" />
    </section>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[0];
}) {
  return (
    <Tilt
      tiltMaxAngleX={10}
      tiltMaxAngleY={10}
      scale={1.02}
      transitionSpeed={2000}
      className="flex-shrink-0 w-[400px]"
    >
      <div className="p-8 rounded-3xl bg-vantablack border border-frosted-border hover:border-electric-cyan/20 transition-colors duration-300">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-electric-cyan to-neon-purple flex items-center justify-center font-heading font-bold text-white text-sm">
            {testimonial.avatar}
          </div>
          <div>
            <div className="font-heading font-semibold text-white">
              {testimonial.name}
            </div>
            <div className="text-sm text-white/40">{testimonial.role}</div>
          </div>
        </div>

        <p className="text-white/60 leading-relaxed">
          &ldquo;{testimonial.content}&rdquo;
        </p>
      </div>
    </Tilt>
  );
}
