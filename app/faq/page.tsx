"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TextReveal } from "@/components/text-reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { Compass, HelpCircle, ChevronDown, ArrowRight, Bitcoin, Shield, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/magnetic-button";
import { LiquidGlass } from "@/components/liquid-glass";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const floatingCards = [
  { icon: Bitcoin, color: "#F7931A", top: "12%", left: "8%", delay: 0 },
  { icon: Shield, color: "#10B981", top: "65%", left: "6%", delay: 1.2 },
  { icon: Zap, color: "#F59E0B", top: "18%", right: "8%", delay: 0.8 },
  { icon: Globe, color: "#8B5CF6", top: "70%", right: "7%", delay: 1.6 },
];

const faqs = [
  {
    question: "What is Bitcoin?",
    answer: "Bitcoin is a form of digital currency which is based on an open source code that was created and is held electronically. Bitcoin is a decentralized form of currency, meaning that it does not belong to any form of government and is not controlled by anyone."
  },
  {
    question: "Who Developed Bitcoin?",
    answer: "The original Bitcoin code was designed by Satoshi Nakamoto under MIT open source credentials. In 2008 Nakamoto outlined the idea behind Bitcoin in his White Paper, which scientifically described how the cryptocurrency would function. Bitcoin is the first successful digital currency designed with trust in cryptography over central authorities. Satoshi left the Bitcoin code in the hands of developers and the community in 2010. Thus far hundreds of developers have added to the core code throughout the years."
  },
  {
    question: "What is Bitcoin Mining?",
    answer: "Bitcoin mining is analogous to the mining of gold, but its digital form. The process involves specialized computers solving algorithmic equations or hash functions. These problems help miners to confirm blocks of transactions held within the network. Bitcoin mining provides a reward for miners by paying out in Bitcoin in turn the miners confirm transactions on the blockchain. Miners introduce new Bitcoin into the network and also secure the system with transaction confirmation. They are also rewarded network fees for when they harvest new coin and a time when the last bitcoin is found mining will continue."
  },
  {
    question: "Is Bitcoin Used For Illegal Activities?",
    answer: "This is a yet another controversial topic. Because of the freedom and the degree of anonymity that the use of Bitcoin offers, many users who were seeking to purchase or solicit illegal goods or services initially turned to the use of Bitcoin as a method of payment."
  },
  {
    question: "Can Bitcoin Be Regulated In Any Way?",
    answer: "Again, when a user decides to use a specific type of software for their Bitcoin wallet, they are deciding what direction the Bitcoin network is heading towards. In other words, you need the cooperation of nearly every single user in order to modify any aspect of the Bitcoin protocol."
  },
  {
    question: "Is Bitcoin anonymous?",
    answer: "Participants in Bitcoin transactions are identified by public addresses – those are the long strings of around 30 characters you see in a person’s Bitcoin address, usually starting with the numerals ‘1’ or ‘3’. For every transaction, the sending and receiving addresses are publicly-viewable."
  },
  {
    question: "How Can I Sell Bitcoins?",
    answer: "Bitcoins can be sold locally using LocalBitcoins, on Bitcoin brokerages / exchanges, using two-way Bitcoin Teller Machines (BTM’s) or you can pay for a good or service with them. Bitcoins can be sold to just about anyone as long as they have a Bitcoin address, and can be sold for any fiat currency in the world or traded for a physical good. Feel free to check out our recommended list of exchanges and brokerage services to sell your bitcoins online."
  }
];

export default function FAQ() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 200]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
                <HelpCircle className="h-4 w-4" />
                <span>Frequently Asked Questions</span>
              </div>
            </ScrollReveal>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              <TextReveal delay={0.1}>Got Questions?</TextReveal>
            </h1>
          </div>

          {/* Accordion List */}
          <div className="space-y-4 mb-20">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <ScrollReveal key={faq.question} delay={index * 0.05} animation="fade-in-up">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden transition-colors hover:bg-white/[0.04]">
                    <button
                      className="flex w-full items-center justify-between p-6 text-left"
                      onClick={() => toggleFAQ(index)}
                    >
                      <span className="text-base md:text-lg font-semibold text-white pr-4">
                        {faq.question}
                      </span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-muted-foreground"
                      >
                        <ChevronDown className="h-5 w-5" />
                      </motion.div>
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.04, 0.62, 0.23, 0.98] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-white/5 p-6 bg-white/[0.01]">
                            <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
