"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TextReveal } from "@/components/text-reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { ShieldAlert, Compass, ArrowRight, Bitcoin, Shield, Zap, Globe } from "lucide-react";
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

export default function About() {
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

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          
          {/* Header section */}
          <div className="mb-16 text-center">
            <ScrollReveal>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
                <Compass className="h-4 w-4" />
                <span>About Us</span>
              </div>
            </ScrollReveal>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <TextReveal delay={0.1}>Bitcoin Bazaar</TextReveal>
            </h1>
          </div>

          <div className="space-y-12">
            
            {/* Description Card */}
            <ScrollReveal delay={0.2} animation="fade-in-up">
              <SpotlightCard className="bg-white/[0.02] p-8 md:p-10 hover:bg-white/[0.03] transition-all border border-white/10">
                <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
                  A place for everyone who wants to simply buy and sell Bitcoin or other cryptocurrencies In person. 
                  Our goal is to make it easy, safe to trade bitcoin. We get you the best market value and charge a fair fee. 
                  Just walk in to our location and start trading in person.
                </p>
              </SpotlightCard>
            </ScrollReveal>

            {/* Risk Warning Card */}
            <ScrollReveal delay={0.3} animation="fade-in-up">
              <div className="relative rounded-2xl border border-amber-500/20 bg-amber-500/5 p-8 backdrop-blur-md">
                <div className="flex gap-4">
                  <ShieldAlert className="h-6 w-6 shrink-0 text-amber-500" />
                  <div>
                    <h3 className="font-semibold text-amber-500 uppercase tracking-wider text-sm mb-3">Risk Warning</h3>
                    <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                      Bitcoin is not legal tender and is not backed by any government. Accounts and value balances are not subject to any government backed deposit insurance or any other government protections.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* CTA section */}
            <ScrollReveal delay={0.4} animation="scale-in">
              <LiquidGlass className="p-8 sm:p-12 text-center" intensity={0.4}>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Get Started Today With Bitcoin
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground text-sm md:text-base">
                  Open account for free and start trading Bitcoins!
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

        </div>
      </main>
      <Footer />
    </>
  );
}
