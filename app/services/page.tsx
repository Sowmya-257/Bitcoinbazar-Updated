"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TextReveal } from "@/components/text-reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { ArrowUpDown, TrendingUp, Cpu, Clock, Compass, ArrowRight, Bitcoin, Shield, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/magnetic-button";
import { LiquidGlass } from "@/components/liquid-glass";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";

const floatingCards = [
  { icon: Bitcoin, color: "#F7931A", top: "12%", left: "8%", delay: 0 },
  { icon: Shield, color: "#10B981", top: "65%", left: "6%", delay: 1.2 },
  { icon: Zap, color: "#F59E0B", top: "18%", right: "8%", delay: 0.8 },
  { icon: Globe, color: "#8B5CF6", top: "70%", right: "7%", delay: 1.6 },
];

const services = [
  {
    icon: ArrowUpDown,
    title: "Crypto Exchange",
    description: "Walk in to our location and use Cash, Email transfer or Wire transfer to buy or sell bitcoin. You can trade not only bitcoin but most of cryptocurrencies.",
    color: "rgba(245, 158, 11, 0.15)",
    iconColor: "#F59E0B"
  },
  {
    icon: TrendingUp,
    title: "Bitcoin Investment",
    description: "If you are iterested to invest in bitcoin and don't know where to start, we can help you. If you are new to bitcoin and other cryptos, we are happy to answer your questions.",
    color: "rgba(16, 185, 129, 0.15)",
    iconColor: "#10B981"
  },
  {
    icon: Cpu,
    title: "Investment in Mining",
    description: "We offer consultations and solutions for those who are interested to start crypto mining. If you are considering to start bitcoin mining, we are here to help.",
    color: "rgba(59, 130, 246, 0.15)",
    iconColor: "#3B82F6"
  },
  {
    icon: Clock,
    title: "Future Trades",
    description: "Are you looking to buy or sell cryptocurrency at a certain market value? we can leave your order open for when the price hits so your order gets filled.",
    color: "rgba(139, 92, 246, 0.15)",
    iconColor: "#8B5CF6"
  }
];

export default function Services() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 200]);

  return (
    <>
      <Navbar />
      <main className="relative flex-1 pt-32 pb-20 overflow-hidden">
        {/* Floating crypto cards - nested to separate scroll parallax from floating animation */}
        {floatingCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={index}
              className="pointer-events-none absolute z-20 hidden lg:block"
              style={{
                top: card.top,
                left: card.left,
                right: card.right,
                y: y1,
                willChange: "transform",
              }}
            >
              <motion.div
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-2xl"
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
            </motion.div>
          );
        })}

        <div className="absolute inset-0 -z-10 bg-noise-fine" />
        <div className="absolute inset-0 -z-10 bg-grid-faint opacity-15" />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          {/* Header section */}
          <div className="mb-20 text-center">
            <ScrollReveal>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
                <Compass className="h-4 w-4" />
                <span>Our Services</span>
              </div>
            </ScrollReveal>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <TextReveal delay={0.1}>What We Offer</TextReveal>
            </h1>
          </div>

          {/* Services Grid */}
          <div className="grid gap-6 md:grid-cols-2 mb-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <ScrollReveal key={service.title} delay={index * 0.08} animation="scale-in">
                  <SpotlightCard className="bg-white/[0.02] p-8 hover:bg-white/[0.04] transition-all border border-white/10 h-full">
                    <div className="flex flex-col gap-6">
                      <div 
                        className="flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition-all"
                        style={{ 
                          backgroundColor: service.color, 
                          color: service.iconColor,
                          borderColor: `${service.iconColor}33`
                        }}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-foreground mb-3">{service.title}</h2>
                        <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{service.description}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>

          {/* CTA Section */}
          <ScrollReveal delay={0.4} animation="scale-in">
            <LiquidGlass className="p-8 sm:p-12 text-center" intensity={0.4}>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Get Started Today With Bitcoin and other cryptos
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground text-sm md:text-base">
                Walk in to our location and start trading cryptocurrency !
              </p>
              <div className="mt-8 flex justify-center">
                <MagneticButton>
                  <Link href="/contact">
                    <Button size="lg" className="h-12 px-8 text-sm magnetic-glow shine">
                      Contact Us
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </MagneticButton>
              </div>
            </LiquidGlass>
          </ScrollReveal>

        </div>
      </main>
      <Footer />
    </>
  );
}
