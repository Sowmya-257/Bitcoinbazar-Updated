"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TextReveal } from "@/components/text-reveal";
import { cryptoCoins } from "@/lib/data";
import { Bitcoin, Layers } from "lucide-react";

function CoinIcon({ color }: { color: string }) {
  return (
    <div
      className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-110"
      style={{ backgroundColor: color, boxShadow: `0 12px 36px -12px ${color}88` }}
    >
      <Bitcoin className="h-7 w-7" />
    </div>
  );
}

export function CryptoShowcase() {
  return (
    <section id="trade" className="relative py-28 lg:py-36">
      <div className="absolute inset-0 bg-noise-fine" />
      <div className="absolute inset-0 bg-grid-faint opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-20 text-center">
          <ScrollReveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
              <Layers className="h-4 w-4" />
              <span>Supported assets</span>
            </div>
          </ScrollReveal>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <TextReveal delay={0.2}>Trade the assets</TextReveal>
            <br />
            <TextReveal className="text-gradient-aurora" delay={0.4}>
              that matter
            </TextReveal>
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cryptoCoins.map((coin, index) => (
            <ScrollReveal key={coin.id} delay={index * 0.1} animation="scale-in">
              <motion.div
                className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-all duration-300 hover:border-primary/30 hover:bg-white/[0.06]"
                whileHover={{ x: 8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <CoinIcon color={coin.color} />
                <div>
                  <h3 className="font-semibold text-foreground">
                    {coin.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{coin.symbol}</p>
                </div>
                <div className="ml-auto rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  Active
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          And 200+ more digital assets available to trade instantly.
        </p>
      </div>
    </section>
  );
}
