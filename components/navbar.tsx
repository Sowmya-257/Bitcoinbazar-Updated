"use client";

import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/magnetic-button";
import { Menu, X, Bitcoin } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Assets", href: "#trade" },
  { label: "Security", href: "#security" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "top-4 mx-4 rounded-2xl border border-white/10 bg-background/80 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:mx-8 lg:mx-auto lg:left-1/2 lg:right-auto lg:w-[calc(100%-4rem)] lg:max-w-6xl lg:-translate-x-1/2"
          : "border-b border-white/10 bg-background/60 backdrop-blur-2xl"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "h-12" : "h-16"
        }`}
      >
        <a href="#" className="flex items-center gap-2 text-xl font-bold">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Bitcoin className="h-5 w-5" />
          </div>
          <span className="text-gradient-subtle">Bitcoin Bazar</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="link-underline rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
          >
            Log in
          </Button>
          <MagneticButton strength={0.2}>
            <Button size="sm" className="magnetic-glow">
              Get Started
            </Button>
          </MagneticButton>
        </div>

        <button
          className="rounded-lg p-2 text-foreground transition-colors hover:bg-white/5 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-background/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2">
            <Button variant="outline" className="w-full">
              Log in
            </Button>
            <MagneticButton strength={0.2} className="w-full">
              <Button className="w-full magnetic-glow">Get Started</Button>
            </MagneticButton>
          </div>
        </div>
      )}
    </motion.header>
  );
}
