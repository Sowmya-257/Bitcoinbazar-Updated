"use client";

import { motion } from "framer-motion";
import { TextReveal } from "@/components/text-reveal";
import { ScrollReveal } from "@/components/scroll-reveal";
import { UserPlus, Wallet, ArrowRightLeft, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create your account",
    description: "Sign up in seconds. Verify your identity once and unlock the full platform.",
  },
  {
    number: "02",
    icon: Wallet,
    title: "Fund your wallet",
    description: "Connect a bank card, wire transfer, or existing crypto wallet with ease.",
  },
  {
    number: "03",
    icon: ArrowRightLeft,
    title: "Start trading",
    description: "Buy and sell Bitcoin, Ethereum, and 200+ assets instantly and securely.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Grow your portfolio",
    description: "Track performance, set alerts, and build your future with powerful tools.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 lg:py-36">
      <div className="absolute inset-0 bg-noise-fine" />
      <div className="absolute inset-0 bg-grid-faint opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center">
          <ScrollReveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
              <span>How it works</span>
            </div>
          </ScrollReveal>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <TextReveal delay={0.2}>Four steps to</TextReveal>{" "}
            <TextReveal className="text-gradient-aurora" delay={0.4}>
              crypto freedom
            </TextReveal>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <ScrollReveal key={step.number} delay={index * 0.1} animation="fade-in-up">
                <motion.div
                  className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.05]"
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="absolute -right-4 -top-4 text-7xl font-bold text-white/[0.03]">
                    {step.number}
                  </div>
                  <div className="relative z-10">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-all group-hover:bg-primary/20 group-hover:ring-primary/40">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
