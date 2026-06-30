"use client";

import { Bitcoin, Send, MessageCircle, MapPin, Phone, Clock, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Fees", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-gradient-to-b from-white/[0.03] to-background pt-20 pb-10">
      <div className="absolute inset-0 bg-noise-fine" />
      <div className="absolute inset-0 bg-grid-faint opacity-10" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Column 1: Description */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Bitcoin className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-gradient-aurora">Bitcoin Bazar</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Bitcoin Bazaar is a place for everyone who wants to simply buy and sell Bitcoins and other cryptocurrencies. 
              Our mission is to reduce the high fee that is associated with buying and selling cryptocurrencies, create transparency 
              and enable customers to trade with peace of mind knowing they are getting the best deal in the market. 
              Make an appointment and walk in to our location and start buying and selling crypto.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Our Company</h4>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact & Hours */}
          <div className="space-y-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Contact Us</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span>
                  2550 Shaughnessy St,<br />
                  Port Coquitlam, BC (Unit 206)
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <a href="tel:+17785122676" className="hover:text-primary">
                  (778) 512 2676
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p><strong>mon-fri:</strong> 10am ⇾ 06pm</p>
                  <p className="mt-1"><strong>sat-sun:</strong> By Appointment Only</p>
                </div>
              </li>
            </ul>

            {/* Messaging Profiles */}
            <div className="flex items-center gap-3 pt-2">
              <motion.a
                href="https://api.whatsapp.com/send?phone=7785122676"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                <MessageCircle className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="https://t.me/BitcoinBazaarVancouver"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition-colors hover:border-sky-500/30 hover:bg-sky-500/10 hover:text-sky-400"
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                <Send className="h-4 w-4" />
              </motion.a>
            </div>
          </div>

          {/* Column 4: Map & Payments */}
          <div className="space-y-6">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">Find Us</h4>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2603.7712816860503!2d-122.78164170000001!3d49.2617809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548678ac84ee6af9%3A0x3efb7f1fd0a0be6c!2s2550%20Shaughnessy%20St%2C%20Port%20Coquitlam%2C%20BC%20V3C%203G2!5e0!3m2!1sen!2sca!4v1683667438722!5m2!1sen!2sca"
                width="100%"
                height="130"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="space-y-2">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Supported Payment Methods</h5>
              <div className="flex flex-col gap-2 text-xs font-semibold text-foreground text-center max-w-[200px]">
                <span className="rounded-md border border-white/10 bg-white/5 py-1.5">CASH</span>
                <span className="rounded-md border border-white/10 bg-white/5 py-1.5">E-TRANSFER</span>
                <span className="rounded-md border border-white/10 bg-white/5 py-1.5">WIRE TRANSFER</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted-foreground">
            Copyright © 2022 Bitcoin Bazaar All Rights Reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <a href="http://btcbazaar.ca" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
              AML Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
