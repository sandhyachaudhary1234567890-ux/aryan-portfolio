"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import {
  Brain,
  Zap,
  TrendingUp,
  Palette,
  Globe,
  Rocket,
} from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI Marketing",
    description:
      "Intelligent campaign orchestration using predictive analytics and machine learning to maximize ROI.",
    size: "large",
    gradient: "from-electric-cyan/20 to-transparent",
  },
  {
    icon: Zap,
    title: "Automation",
    description:
      "End-to-end workflow automation that eliminates manual tasks and scales your operations infinitely.",
    size: "small",
    gradient: "from-neon-purple/20 to-transparent",
  },
  {
    icon: TrendingUp,
    title: "Viral Growth",
    description:
      "Data-backed viral mechanics and growth loops engineered for explosive audience expansion.",
    size: "small",
    gradient: "from-electric-cyan/10 to-neon-purple/10",
  },
  {
    icon: Palette,
    title: "Content Strategy",
    description:
      "AI-enhanced content calendars, creative direction, and platform-native storytelling.",
    size: "medium",
    gradient: "from-neon-purple/15 to-transparent",
  },
  {
    icon: Globe,
    title: "Branding",
    description:
      "Premium brand identity systems that command attention and build lasting trust.",
    size: "medium",
    gradient: "from-electric-cyan/15 to-transparent",
  },
  {
    icon: Rocket,
    title: "Website Systems",
    description:
      "High-conversion web experiences built with cutting-edge tech and performance optimization.",
    size: "large",
    gradient: "from-neon-purple/20 to-electric-cyan/10",
  },
];

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      ref={ref}
      className="relative py-32 px-6 bg-obsidian overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-glow-cyan rounded-full blur-3xl opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-electric-cyan font-heading text-sm uppercase tracking-[0.2em] mb-4 block">
            Capabilities
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight">
            Services Built for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-neon-purple">
              Scale
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
          {services.map((service, i) => (
            <BentoCard
              key={service.title}
              service={service}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BentoCard({
  service,
  index,
  isInView,
}: {
  service: (typeof services)[0];
  index: number;
  isInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct * 15);
    y.set(yPct * 15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sizeClasses =
    service.size === "large"
      ? "md:col-span-2"
      : service.size === "medium"
      ? "md:col-span-1 md:row-span-2"
      : "";

  const Icon = service.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: mouseYSpring,
        rotateY: mouseXSpring,
        transformStyle: "preserve-3d",
      }}
      className={`group relative ${sizeClasses} rounded-3xl overflow-hidden cursor-pointer`}
      data-cursor-text="Explore"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-vantablack border border-frosted-border rounded-3xl transition-colors duration-500 group-hover:border-electric-cyan/30" />

      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}
      />

      {/* Content */}
      <div className="relative z-10 p-8 h-full flex flex-col justify-between">
        <div className="w-14 h-14 rounded-2xl bg-frosted-white border border-frosted-border flex items-center justify-center group-hover:border-electric-cyan/30 transition-colors duration-300">
          <Icon
            size={24}
            className="text-electric-cyan transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <div>
          <h3 className="font-heading text-2xl font-bold text-white mb-3 group-hover:text-electric-cyan transition-colors duration-300">
            {service.title}
          </h3>
          <p className="text-white/50 leading-relaxed group-hover:text-white/70 transition-colors duration-300">
            {service.description}
          </p>
        </div>

        {/* Corner glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-electric-cyan/10 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
}
