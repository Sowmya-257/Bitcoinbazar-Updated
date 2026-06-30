"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TextReveal } from "@/components/text-reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { DollarSign, Landmark, Compass, ArrowRight, Bitcoin, Shield, Zap, Globe } from "lucide-react";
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

const tiers = [
  {
    range: "$50 - $500",
    rate: "5.5%",
    description: "Ideal for small test trades and first-time buyers getting started.",
    color: "rgba(59, 130, 246, 0.15)",
    badgeColor: "#3B82F6"
  },
  {
    range: "$501 - $1000",
    rate: "5%",
    description: "Competitive rates for intermediate casual buyers and sellers.",
    color: "rgba(16, 185, 129, 0.15)",
    badgeColor: "#10B981"
  },
  {
    range: "$1001 - $3000",
    rate: "4.5%",
    description: "Standard trading volume tier with highly reduced commissions.",
    color: "rgba(139, 92, 246, 0.15)",
    badgeColor: "#8B5CF6"
  },
  {
    range: "$3001 - $9700",
    rate: "4%",
    description: "Best market value for high volume transactions and frequent traders.",
    color: "rgba(245, 158, 11, 0.15)",
    badgeColor: "#F59E0B"
  }
];

export default function Pricing() {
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
          <div className="mb-16 text-center">
            <ScrollReveal>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
                <Compass className="h-4 w-4" />
                <span>Our Prices</span>
              </div>
            </ScrollReveal>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <TextReveal delay={0.1}>Fees & Rates</TextReveal>
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-lg text-muted-foreground">
              Buy or Sell Bitcoin and other Cryptocurrency using Cash, Email Transfer and Wire Transfer. 
              Bitcoin Bazaar offers highly competitive rates.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
            {tiers.map((tier, index) => {
              return (
                <ScrollReveal key={tier.range} delay={index * 0.08} animation="scale-in">
                  <SpotlightCard className="bg-white/[0.02] p-6 hover:bg-white/[0.04] transition-all border border-white/10 h-full">
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        <div className="mb-4">
                          <span 
                            className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
                            style={{ 
                              backgroundColor: tier.color, 
                              color: tier.badgeColor 
                            }}
                          >
                            {tier.range}
                          </span>
                        </div>
                        <div className="my-6 flex items-baseline">
                          <span className="text-2xl font-bold text-primary mr-1.5">$</span>
                          <span className="text-5xl font-extrabold text-white tracking-tight">{tier.rate}</span>
                        </div>
                        <p className="text-muted-foreground text-xs leading-relaxed mb-6">{tier.description}</p>
                      </div>
                      
                      <div className="w-full">
                        <Link href="/contact" className="w-full block">
                          <Button size="sm" variant="outline" className="w-full h-9 text-xs border-primary/20 hover:border-primary/45 bg-primary/5 hover:bg-primary/10 text-primary transition-all rounded-xl font-medium">
                            Contact Us
                          </Button>
                        </Link>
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
                Walk in to our location and start trading cryptocurrency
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
