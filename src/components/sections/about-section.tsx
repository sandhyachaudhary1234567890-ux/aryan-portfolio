"use client";

import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 7, suffix: "+", label: "Years Experience" },
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "M+", label: "Impressions Driven" },
  { value: 98, suffix: "%", label: "Client Retention" },
];

const timeline = [
  {
    year: "2018",
    title: "Marketing Foundation",
    description: "Started in traditional digital marketing, mastering paid acquisition.",
  },
  {
    year: "2020",
    title: "AI Integration",
    description: "Pioneered AI-driven campaign optimization and predictive analytics.",
  },
  {
    year: "2022",
    title: "Full-Stack Systems",
    description: "Expanded into automation, web systems, and brand architecture.",
  },
  {
    year: "2024",
    title: "Elite Consultancy",
    description: "Serving high-ticket clients with precision-engineered growth systems.",
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!statsRef.current) return;

    const counters = statsRef.current.querySelectorAll(".stat-value");
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute("data-target") || "0");
      gsap.fromTo(
        counter,
        { innerText: 0 },
        {
          innerText: target,
          duration: 2,
          ease: "power2.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: counter,
            start: "top 80%",
            once: true,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-32 px-6 bg-obsidian overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="text-electric-cyan font-heading text-sm uppercase tracking-[0.2em] mb-4 block">
                About Me
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight mb-8">
                Architecting the{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-neon-purple">
                  Future
                </span>{" "}
                of Marketing
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-white/60 leading-relaxed mb-12"
            >
              <p>
                I don&apos;t just run campaigns. I build intelligent marketing
                ecosystems that learn, adapt, and scale autonomously.
              </p>
              <p>
                With a background at the intersection of creative strategy and
                machine learning, I help brands transcend traditional growth
                limits. Every system is engineered for precision, every creative
                is optimized for impact.
              </p>
              <p>
                My clients don&apos;t just get better metrics. They get a
                competitive moat powered by AI.
              </p>
            </motion.div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-2xl bg-frosted-white border border-frosted-border"
                >
                  <div className="font-heading text-3xl md:text-4xl font-bold text-white mb-1">
                    <span
                      className="stat-value"
                      data-target={stat.value}
                    >
                      0
                    </span>
                    {stat.suffix}
                  </div>
                  <div className="text-sm text-white/40 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Timeline */}
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-gradient-to-b from-electric-cyan via-neon-purple to-transparent" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.8,
                    delay: 0.4 + i * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pl-12"
                >
                  <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-vantablack border-2 border-electric-cyan flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-electric-cyan" />
                  </div>

                  <div className="p-6 rounded-2xl bg-frosted-white border border-frosted-border hover:border-electric-cyan/30 transition-colors duration-300">
                    <span className="text-electric-cyan font-heading text-sm font-bold mb-2 block">
                      {item.year}
                    </span>
                    <h4 className="font-heading text-xl font-bold text-white mb-2">
                      {item.title}
                    </h4>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
