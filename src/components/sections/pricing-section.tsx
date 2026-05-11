"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "$2,500",
    period: "/month",
    description: "Perfect for early-stage brands ready to systemize growth.",
    features: [
      "AI Content Strategy",
      "Social Media Automation",
      "Monthly Analytics Report",
      "Email Support",
      "1 Campaign Channel",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    price: "$5,000",
    period: "/month",
    description: "For scaling brands that need full-stack marketing systems.",
    features: [
      "Everything in Starter",
      "Multi-Channel Campaigns",
      "AI Ad Optimization",
      "Weekly Strategy Calls",
      "Custom Automation Workflows",
      "Priority Support",
    ],
    cta: "Scale Now",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Bespoke systems for market leaders and high-growth startups.",
    features: [
      "Everything in Growth",
      "Dedicated AI Engineer",
      "Custom Model Training",
      "Full-Funnel Attribution",
      "White-Label Solutions",
      "24/7 Slack Access",
      "Quarterly Business Reviews",
    ],
    cta: "Book a Call",
    popular: false,
  },
];

export function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="pricing"
      ref={ref}
      className="relative py-32 px-6 bg-obsidian overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-glow-purple rounded-full blur-3xl opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-neon-purple font-heading text-sm uppercase tracking-[0.2em] mb-4 block">
            Investment
          </span>
          <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-tight">
            Transparent{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-electric-cyan">
              Pricing
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative rounded-3xl p-8 ${
                tier.popular
                  ? "bg-vantablack border-2 border-electric-cyan/50 shadow-[0_0_60px_rgba(0,229,255,0.1)]"
                  : "bg-vantablack border border-frosted-border"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-cyan text-obsidian text-xs font-heading font-bold uppercase tracking-wider">
                    <Sparkles size={12} />
                    Recommended
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="font-heading text-xl font-bold text-white mb-2">
                  {tier.name}
                </h3>
                <p className="text-white/40 text-sm">{tier.description}</p>
              </div>

              <div className="mb-8">
                <span className="font-heading text-5xl font-bold text-white">
                  {tier.price}
                </span>
                <span className="text-white/40">{tier.period}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-white/60"
                  >
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        tier.popular
                          ? "bg-electric-cyan/20 text-electric-cyan"
                          : "bg-white/10 text-white/40"
                      }`}
                    >
                      <Check size={12} />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full text-center py-4 rounded-full font-heading font-semibold text-sm uppercase tracking-wider transition-all duration-300 ${
                  tier.popular
                    ? "bg-white text-obsidian hover:shadow-[0_0_40px_rgba(0,229,255,0.4)]"
                    : "bg-frosted-white border border-frosted-border text-white hover:border-electric-cyan/30"
                }`}
                data-cursor-text="Select"
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
