"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Neural Brand Systems",
    category: "AI Marketing",
    description:
      "End-to-end AI-driven brand architecture for a Series B fintech startup. Achieved 340% increase in qualified leads.",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&q=80",
    color: "#00e5ff",
  },
  {
    id: 2,
    title: "Viral Loop Engine",
    category: "Growth",
    description:
      "Engineered a referral mechanics system that generated 2M+ organic impressions in 30 days for a DTC brand.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    color: "#b026ff",
  },
  {
    id: 3,
    title: "Autonomous Content OS",
    category: "Automation",
    description:
      "Built a fully autonomous content pipeline using GPT-4V and custom workflows. 10x output with zero manual intervention.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    color: "#00e5ff",
  },
  {
    id: 4,
    title: "Luxury Web Experience",
    category: "Web Systems",
    description:
      "Premium immersive website for a high-end concierge service. 98 Lighthouse score and 40% conversion rate.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    color: "#b026ff",
  },
  {
    id: 5,
    title: "Predictive Ad Stack",
    category: "AI Marketing",
    description:
      "Machine learning ad optimization system that reduced CPA by 60% while scaling spend 5x.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    color: "#00e5ff",
  },
  {
    id: 6,
    title: "Identity Redesign",
    category: "Branding",
    description:
      "Complete brand identity overhaul for a tech unicorn. New visual system adopted across 12 global markets.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    color: "#b026ff",
  },
];

export function PortfolioSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  return (
    <section
      id="portfolio"
      ref={ref}
      className="relative py-32 px-6 bg-obsidian overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-neon-purple font-heading text-sm uppercase tracking-[0.2em] mb-4 block">
            Selected Work
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight">
            Projects That{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-electric-cyan">
              Deliver
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isInView={isInView}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  isInView,
  onSelect,
}: {
  project: (typeof projects)[0];
  index: number;
  isInView: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={onSelect}
      className="group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer"
      data-cursor-text="View"
    >
      {/* Image */}
      <Image
        src={project.image}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <motion.div
          initial={false}
          className="transform transition-transform duration-500 group-hover:translate-y-0 translate-y-4"
        >
          <span
            className="text-sm font-medium uppercase tracking-wider mb-2 block"
            style={{ color: project.color }}
          >
            {project.category}
          </span>
          <h3 className="font-heading text-2xl font-bold text-white mb-2">
            {project.title}
          </h3>
          <p className="text-white/60 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {project.description}
          </p>
        </motion.div>

        {/* View icon */}
        <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
          <ExternalLink size={18} className="text-white" />
        </div>
      </div>

      {/* Border glow on hover */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          boxShadow: `inset 0 0 0 1px ${project.color}40`,
        }}
      />
    </motion.div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof projects)[0];
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-obsidian/90 backdrop-blur-xl" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-vantablack border border-frosted-border rounded-3xl overflow-hidden"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors"
        >
          <X size={18} className="text-white" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="relative aspect-square md:aspect-auto">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="p-8 md:p-12 flex flex-col justify-center">
            <span
              className="text-sm font-medium uppercase tracking-wider mb-4 block"
              style={{ color: project.color }}
            >
              {project.category}
            </span>
            <h3 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6">
              {project.title}
            </h3>
            <p className="text-white/60 leading-relaxed mb-8">
              {project.description}
            </p>
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-obsidian font-heading font-semibold text-sm hover:shadow-[0_0_30px_rgba(0,229,255,0.3)] transition-shadow duration-300"
            >
              View Live Project
              <ExternalLink size={16} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
