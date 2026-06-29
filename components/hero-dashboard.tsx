"use client";

import { motion } from "framer-motion";
import { Bitcoin, Shield, ArrowUpRight, Wallet, Bell, Search, Zap } from "lucide-react";

export function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-16 w-full max-w-4xl perspective-1000"
    >
      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-1 shadow-2xl shadow-black/40 backdrop-blur-2xl">
        {/* Inner glow sheen */}
        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-primary/10 via-transparent to-amber-500/10 opacity-50" />

        <div className="relative grid gap-6 rounded-[1.8rem] bg-[linear-gradient(145deg,oklch(0.15_0.02_260/0.6),oklch(0.12_0.02_260/0.4))] p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
          {/* Left column */}
          <div className="space-y-6">
            {/* Top bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Bitcoin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Bitcoin Bazar</p>
                  <p className="text-xs text-muted-foreground">Verified Account</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Search className="h-4 w-4" />
                <Bell className="h-4 w-4" />
              </div>
            </div>

            {/* Balance card */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Assets</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Digital Portfolio</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  <ArrowUpRight className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-primary to-amber-500" />
              </div>
              <div className="mt-4 flex gap-3">
                <div className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-muted-foreground">Bitcoin</div>
                <div className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-muted-foreground">Ethereum</div>
                <div className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-muted-foreground">Solana</div>
              </div>
            </div>

            {/* Security badge */}
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium">Bank-grade security</p>
                <p className="text-xs text-muted-foreground">Cold storage, multi-sig, 2FA enabled</p>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">Asset Overview</p>
              <div className="rounded-full bg-white/5 px-2 py-1 text-xs text-muted-foreground">This week</div>
            </div>

            {/* Mini chart bars */}
            <div className="flex h-36 items-end gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              {[35, 55, 40, 70, 50, 80, 65, 90, 75, 85].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.8, delay: 1 + i * 0.05 }}
                  className="flex-1 rounded-full bg-gradient-to-t from-primary to-primary/40 opacity-80"
                />
              ))}
            </div>

            {/* Asset list */}
            <div className="space-y-3">
              {[
                { name: "Bitcoin", symbol: "BTC", color: "#F7931A" },
                { name: "Ethereum", symbol: "ETH", color: "#627EEA" },
                { name: "Solana", symbol: "SOL", color: "#14F195" },
              ].map((asset) => (
                <div
                  key={asset.symbol}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
                      style={{ backgroundColor: asset.color }}
                    >
                      <span className="text-xs font-bold">{asset.symbol[0]}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{asset.name}</p>
                      <p className="text-xs text-muted-foreground">{asset.symbol}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Wallet className="ml-auto h-4 w-4 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Available</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Orbiting coins */}
      {[Bitcoin, Shield, Zap].map((Icon, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute rounded-2xl border border-white/10 bg-white/[0.05] p-3 backdrop-blur-xl"
          style={{
            top: i === 0 ? "10%" : i === 1 ? "75%" : "45%",
            left: i === 0 ? "-6%" : i === 1 ? "8%" : "92%",
          }}
          animate={{
            y: [0, -12, 0],
            rotate: [0, 4, -4, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.6,
          }}
        >
          <Icon className="h-5 w-5 text-primary" />
        </motion.div>
      ))}
    </motion.div>
  );
}
