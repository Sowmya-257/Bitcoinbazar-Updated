"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TextReveal } from "@/components/text-reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import {
  Zap,
  Shield,
  Wallet,
  Headphones,
  BarChart3,
  ArrowDownToLine,
  LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Shield,
  Wallet,
  Headphones,
  BarChart3,
  ArrowDownToLine,
};

const features = [
  {
    icon: "Zap",
    title: "Lightning execution",
    description: "Trades settle in milliseconds with smart order routing across global liquidity pools.",
  },
  {
    icon: "Shield",
    title: "Military-grade security",
    description: "End-to-end encryption, cold storage, and multi-signature wallets protect every asset.",
  },
  {
    icon: "Wallet",
    title: "All your wallets, unified",
    description: "Connect external wallets, bank accounts, and cards in one elegant dashboard.",
  },
  {
    icon: "BarChart3",
    title: "Advanced analytics",
    description: "Real-time portfolio insights, performance tracking, and customizable alerts.",
  },
  {
    icon: "ArrowDownToLine",
    title: "Recurring buys",
    description: "Automate your strategy with scheduled purchases and dollar-cost averaging tools.",
  },
  {
    icon: "Headphones",
    title: "24/7 human support",
    description: "Talk to real crypto specialists any time, anywhere, in your language.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-28 lg:py-36">
      <div className="absolute inset-0 bg-noise-fine" />
      <div className="absolute inset-0 bg-grid-faint opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center">
          <ScrollReveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
              <Zap className="h-4 w-4" />
              <span>Powerful features</span>
            </div>
          </ScrollReveal>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <TextReveal delay={0.2}>Everything you need</TextReveal>
            <br />
            <TextReveal className="text-gradient-aurora" delay={0.4}>
              to move faster
            </TextReveal>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Zap;
            return (
              <ScrollReveal
                key={feature.title}
                delay={index * 0.08}
                animation="fade-in-up"
              >
                <SpotlightCard className="group h-full bg-white/[0.03] p-8 backdrop-blur-2xl transition-all duration-300 hover:bg-white/[0.05]">
                  <motion.div
                    className="h-full"
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20 group-hover:ring-primary/40">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="relative z-10 mb-3 text-xl font-semibold">{feature.title}</h3>
                    <p className="relative z-10 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </motion.div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
