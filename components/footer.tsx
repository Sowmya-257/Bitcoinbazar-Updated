"use client";

import { Bitcoin, Send, Globe, MessageCircle, Mail } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = [
  { label: "Platform", href: "#" },
  { label: "Security", href: "#security" },
  { label: "Features", href: "#features" },
  { label: "Support", href: "#support" },
];

const socialLinks = [
  { icon: Send, href: "#", label: "Telegram" },
  { icon: MessageCircle, href: "#", label: "Discord" },
  { icon: Globe, href: "#", label: "Website" },
  { icon: Mail, href: "#", label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-gradient-to-b from-white/[0.03] to-background pt-16 pb-10">
      <div className="absolute inset-0 bg-noise-fine" />
      <div className="absolute inset-0 bg-grid-faint opacity-10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-10 md:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Bitcoin className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-gradient-aurora">Bitcoin Bazar</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-8">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="link-underline text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              );
            })}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-white/5 pt-8 text-center sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Bitcoin Bazar. Built for the future of money.
          </p>
          <p className="text-sm text-muted-foreground">
            Demo landing page — not financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
