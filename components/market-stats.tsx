import { AnimatedCounter } from "@/components/animated-counter";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Shield, Users, Globe, Zap } from "lucide-react";

const platformStats = [
  { label: "Active Users", value: "2M+", icon: Users },
  { label: "Countries", value: "160+", icon: Globe },
  { label: "Cryptocurrencies", value: "200+", icon: Zap },
  { label: "Security Rating", value: "AAA", icon: Shield },
];

export function MarketStats() {
  return (
    <section id="markets" className="relative -mt-6 z-20 px-4 sm:px-6 lg:px-8">
      <ScrollReveal animation="scale-in">
        <div className="surface-glass-strong mx-auto grid max-w-6xl divide-y divide-white/5 rounded-3xl border border-white/10 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {platformStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group flex items-center justify-between px-6 py-7 transition-colors hover:bg-white/[0.03] sm:px-8 sm:py-9"
              >
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    <AnimatedCounter value={stat.value} />
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
