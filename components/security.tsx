"use client";

import { motion } from "framer-motion";
import { TextReveal } from "@/components/text-reveal";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Shield, Lock, Eye, Fingerprint, Server, Bell } from "lucide-react";

const protections = [
  { icon: Lock, title: "End-to-end encryption" },
  { icon: Fingerprint, title: "Biometric authentication" },
  { icon: Eye, title: "Privacy-first design" },
  { icon: Server, title: "Cold storage reserves" },
  { icon: Bell, title: "Real-time threat alerts" },
  { icon: Shield, title: "Insurance-backed assets" },
];

export function Security() {
  return (
    <section id="security" className="relative overflow-hidden py-28 lg:py-36">
      <div className="absolute inset-0 bg-noise-fine" />
      <div className="absolute inset-0 gradient-mesh opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <ScrollReveal>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
                <Shield className="h-4 w-4" />
                <span>Security</span>
              </div>
            </ScrollReveal>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <TextReveal delay={0.2}>Built to protect</TextReveal>
              <br />
              <TextReveal className="text-gradient-aurora" delay={0.4}>
                everything you own
              </TextReveal>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Your assets are protected by industry-leading encryption, multi-layer
              authentication, and institutional-grade custody. Sleep easy.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {protections.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={index * 0.08} animation="scale-in">
                  <motion.div
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-all hover:border-primary/30 hover:bg-white/[0.05]"
                    whileHover={{ x: 8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-all group-hover:bg-primary/20">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-medium">{item.title}</span>
                  </motion.div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
