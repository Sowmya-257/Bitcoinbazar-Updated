"use client";

import { Button } from "@/components/ui/button";
import { LiquidGlass } from "@/components/liquid-glass";
import { MagneticButton } from "@/components/magnetic-button";
import { TextReveal } from "@/components/text-reveal";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function CTA() {
  return (
    <section id="support" className="relative py-28 lg:py-36">
      <div className="absolute inset-0 bg-noise-fine" />
      <div className="absolute inset-0 gradient-mesh opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <ScrollReveal animation="scale-in">
          <LiquidGlass className="p-12 sm:p-16 lg:p-20" intensity={0.4}>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <TextReveal delay={0.2}>Get Started Today With</TextReveal>
              <br />
              <TextReveal className="text-gradient-aurora" delay={0.4}>
                Bitcoin and other Cryptos
              </TextReveal>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              Book an appointment and walk in to our location and start trading cryptocurrency !
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <MagneticButton>
                <Link href="/contact">
                  <Button size="lg" className="h-14 px-10 text-base magnetic-glow shine">
                    Contact Us
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link href="/pricing">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 border-white/10 bg-white/5 px-10 text-base backdrop-blur-xl transition-all hover:border-primary/30 hover:bg-white/10"
                  >
                    Explore Rates
                  </Button>
                </Link>
              </MagneticButton>
            </div>
          </LiquidGlass>
        </ScrollReveal>
      </div>
    </section>
  );
}
