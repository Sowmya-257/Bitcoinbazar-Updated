"use client";

import { Button } from "@/components/ui/button";
import { HeroDashboard } from "@/components/hero-dashboard";
import { MagneticButton } from "@/components/magnetic-button";
import { ParticleNetwork } from "@/components/particle-network";
import { TextReveal } from "@/components/text-reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, Bitcoin, Shield, Zap, Globe } from "lucide-react";

const floatingCards = [
  { icon: Bitcoin, color: "#F7931A", top: "12%", left: "8%", delay: 0 },
  { icon: Shield, color: "#10B981", top: "65%", left: "6%", delay: 1.2 },
  { icon: Zap, color: "#F59E0B", top: "18%", right: "8%", delay: 0.8 },
  { icon: Globe, color: "#8B5CF6", top: "70%", right: "7%", delay: 1.6 },
];

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 200]);
  const y2 = useTransform(scrollY, [0, 800], [0, -150]);
  const scale = useTransform(scrollY, [0, 800], [1, 0.85]);
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      {/* Deep animated background layers */}
      <div className="absolute inset-0 bg-noise-fine" />
      <motion.div
        className="absolute inset-0 gradient-mesh-animated opacity-70"
        style={{ y: y1 }}
      />
      <div className="absolute inset-0 bg-grid-faint opacity-25" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_0%,var(--background)_75%)]" />

      {/* Particle network behind the dashboard */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-40">
        <ParticleNetwork />
      </div>

      {/* Giant ambient glow */}
      <motion.div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ y: y2, scale }}
      >
        <div className="relative h-[800px] w-[800px] rounded-full bg-gradient-to-tr from-primary/20 via-amber-500/15 to-purple-500/20 blur-[140px] animate-spotlight-pulse" />
      </motion.div>

      {/* Floating crypto cards */}
      {floatingCards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={index}
            className="pointer-events-none absolute z-20 hidden rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-2xl lg:block"
            style={{
              top: card.top,
              left: card.left,
              right: card.right,
              y: y1,
            }}
            animate={{
              y: [0, -16, 0],
              rotate: [0, 3, -3, 0],
            }}
            transition={{
              duration: 5 + index * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: card.delay,
            }}
          >
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg"
              style={{ backgroundColor: card.color, boxShadow: `0 12px 30px -10px ${card.color}88` }}
            >
              <Icon className="h-6 w-6" />
            </div>
          </motion.div>
        );
      })}

      <div className="relative z-30 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-primary backdrop-blur-xl"
        >
          <Sparkles className="h-4 w-4" />
          <span>Next-generation crypto exchange</span>
        </motion.div>

        <h1 className="text-6xl font-bold tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-9xl">
          <TextReveal delay={0.2}>Your crypto.</TextReveal>
          <br />
          <TextReveal className="text-gradient-aurora" delay={0.4}>
            Your future.
          </TextReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
        >
          A secure, elegant, and borderless platform to buy, sell, and manage digital assets.
          Built for the future of money.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton>
            <Button size="lg" className="h-14 px-10 text-base magnetic-glow shine">
              Explore Platform
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </MagneticButton>
          <MagneticButton>
            <Button
              size="lg"
              variant="outline"
              className="h-14 border-white/10 bg-white/5 px-10 text-base backdrop-blur-xl transition-all hover:border-primary/30 hover:bg-white/10"
            >
              Learn More
            </Button>
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground"
        >
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            200+ supported assets
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            2M+ active users
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            160+ countries
          </span>
        </motion.div>

        <HeroDashboard />
      </div>
    </section>
  );
}
