"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TextReveal } from "@/components/text-reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { MapPin, Phone, Clock, MessageCircle, Send, Compass, Bitcoin, Shield, Zap, Globe } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

const floatingCards = [
  { icon: Bitcoin, color: "#F7931A", top: "12%", left: "8%", delay: 0 },
  { icon: Shield, color: "#10B981", top: "65%", left: "6%", delay: 1.2 },
  { icon: Zap, color: "#F59E0B", top: "18%", right: "8%", delay: 0.8 },
  { icon: Globe, color: "#8B5CF6", top: "70%", right: "7%", delay: 1.6 },
];

export default function Contact() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 200]);

  return (
    <>
      <Navbar />
      <main className="relative flex-1 pt-32 pb-20 overflow-hidden">
        {/* Floating crypto cards */}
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
                <span>Contact Us</span>
              </div>
            </ScrollReveal>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <TextReveal delay={0.1}>Get in touch</TextReveal>
            </h1>
          </div>

          <div className="grid gap-8 md:grid-cols-2 items-stretch">
            
            {/* Left Column: Info Box Card */}
            <ScrollReveal delay={0.2} animation="fade-in-up" className="h-full">
              <SpotlightCard className="bg-white/[0.02] p-8 md:p-10 border border-white/10 space-y-8 h-full flex flex-col justify-between">
                
                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Address</h4>
                      <p className="text-white text-sm leading-relaxed">
                        206 - 2550 Shaughnessy St,<br />
                        Port Coquitlam, BC
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Phone Number</h4>
                      <a href="tel:+17785122676" className="text-white text-sm hover:text-primary transition-colors">
                        +1 (778) 512 2676
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Hours</h4>
                      <div className="text-white text-sm space-y-1">
                        <p><strong>mon-fri:</strong> 10am ⇾ 06pm</p>
                        <p><strong>sat-sun:</strong> By Appointment Only</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Message channels */}
                <div className="flex gap-3 pt-6 border-t border-white/5">
                  <motion.a
                    href="https://api.whatsapp.com/send?phone=7785122676"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 text-xs font-medium text-muted-foreground transition-colors hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
                    whileHover={{ y: -2 }}
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </motion.a>
                  <motion.a
                    href="https://t.me/BitcoinBazaarVancouver"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex h-11 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 text-xs font-medium text-muted-foreground transition-colors hover:border-sky-500/30 hover:bg-sky-500/10 hover:text-sky-400"
                    whileHover={{ y: -2 }}
                  >
                    <Send className="h-4 w-4" />
                    Telegram
                  </motion.a>
                </div>

              </SpotlightCard>
            </ScrollReveal>

            {/* Right Column: Map embed */}
            <ScrollReveal delay={0.3} animation="scale-in" className="h-full">
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 h-full min-h-[350px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2603.7712816860503!2d-122.78164170000001!3d49.2617809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548678ac84ee6af9%3A0x3efb7f1fd0a0be6c!2s2550%20Shaughnessy%20St%2C%20Port%20Coquitlam%2C%20BC%20V3C%203G2!5e0!3m2!1sen!2sca!4v1683667438722!5m2!1sen!2sca"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ScrollReveal>

          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
