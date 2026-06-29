"use client";

import { Shield, Lock, Zap, Globe, Users, Wallet, TrendingUp, Award } from "lucide-react";

const services = [
  { icon: Shield, label: "Secure Trading" },
  { icon: Lock, label: "Bank-grade Encryption" },
  { icon: Zap, label: "Instant Transactions" },
  { icon: Globe, label: "Global Access" },
  { icon: Users, label: "24/7 Support" },
  { icon: Wallet, label: "Multi-wallet Support" },
  { icon: TrendingUp, label: "Advanced Analytics" },
  { icon: Award, label: "Industry Leading" },
];

export function CryptoTicker() {
  const items = [...services, ...services, ...services];

  return (
    <div className="relative z-10 overflow-hidden border-y border-white/5 bg-black/20 py-5 backdrop-blur-sm">
      <div className="absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />

      <div className="flex animate-marquee">
        {items.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={`${service.label}-${index}`}
              className="group mx-3 flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-6 py-3 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:bg-white/[0.06]"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-primary transition-transform group-hover:scale-110">
                <Icon className="h-4 w-4" />
              </div>
              <p className="text-sm font-medium text-foreground whitespace-nowrap">
                {service.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
