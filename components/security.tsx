"use client";

import { motion } from "framer-motion";
import { TextReveal } from "@/components/text-reveal";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { Compass, Award, Zap, Sparkles } from "lucide-react";

const values = [
  {
    icon: Compass,
    title: "Our Mission",
    description: "Our mission is to reduce the high fee that is associated to buying and selling cryptocurrencies, create transparency and enable customers to make trade with a peace of mind knowing they are getting the best deal in the market.",
    color: "rgba(245, 158, 11, 0.15)",
    iconColor: "#F59E0B"
  },
  {
    icon: Award,
    title: "Our Advantages",
    description: "We are transparent and there are no hidden charges. We get you the best market value and we charge a commission on each trade. Every business has a cost so there will be a fee however our fee will be very competitive.",
    color: "rgba(16, 185, 129, 0.15)",
    iconColor: "#10B981"
  },
  {
    icon: Zap,
    title: "Our Promise",
    description: "When we make a trade for you, our goal is to get you the best market value available. We also promise to get you the best rate on fees so you don't have to lose lots of money on high fees. This is why we are here, to save you on high fees.",
    color: "rgba(139, 92, 246, 0.15)",
    iconColor: "#8B5CF6"
  }
];

export function Security() {
  return (
    <section id="about" className="relative overflow-hidden py-28 lg:py-36">
      <div className="absolute inset-0 bg-noise-fine" />
      <div className="absolute inset-0 gradient-mesh opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_1.9fr]">
          {/* Left Side: About Text */}
          <div>
            <ScrollReveal>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
                <Sparkles className="h-4 w-4" />
                <span>About Us</span>
              </div>
            </ScrollReveal>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <TextReveal delay={0.2}>Bitcoin Bazaar</TextReveal>
            </h2>
            <p className="mt-3 text-sm font-semibold uppercase tracking-wider text-primary">
              Buy or Sell Bitcoin and other cryptocurrencies - Best Rates - No hidden Charges
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              A place for everyone who wants to simply buy and sell Bitcoins and other cryptocurrencies. 
              Deposit or request funds using Cash, Email Transfer or Wire Transfer. 
              Instant buy/sell of Bitcoins at fair price is guaranteed.
            </p>
          </div>

          {/* Right Side: Mission, Advantages, Promise Cards */}
          <div className="grid gap-6 sm:grid-cols-1">
            {values.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={index * 0.08} animation="scale-in">
                  <SpotlightCard
                    className="group bg-white/[0.02] p-6 hover:bg-white/[0.04] transition-all"
                  >
                    <div className="flex flex-col sm:flex-row gap-5 items-start">
                      <div 
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 transition-all group-hover:scale-110"
                        style={{ 
                          backgroundColor: item.color, 
                          color: item.iconColor,
                          borderColor: `${item.iconColor}33`
                        }}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
