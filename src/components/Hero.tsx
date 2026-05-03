"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Globe } from "lucide-react";


export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/2 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Next-Gen Civic Intelligence</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl"
          >
            Empowering <span className="text-gradient">Democracy</span> <br />
            through <span className="text-gradient">Cognitive AI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl"
          >
            CivicVerse AI transforms complex electoral processes into an adaptive, multilingual journey. 
            Navigate your voting rights with government-grade intelligence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row"
          >
            <button className="group relative flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-bold text-black transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(56,189,248,0.5)]">
              Start Your Journey
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-white/10">
              Watch Demo
            </button>
          </motion.div>
        </div>

        {/* Feature badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <div className="glass-card flex flex-col gap-4 rounded-3xl p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
              <Globe className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-white">Multilingual Copilot</h3>
            <p className="text-zinc-400">Breaking language barriers with real-time translation in 20+ regional languages.</p>
          </div>

          <div className="glass-card flex flex-col gap-4 rounded-3xl p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/10">
              <ShieldCheck className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="text-xl font-bold text-white">Misinformation Shield</h3>
            <p className="text-zinc-400">Verified facts grounded in official electoral data to prevent digital deception.</p>
          </div>

          <div className="glass-card flex flex-col gap-4 rounded-3xl p-8 sm:col-span-2 lg:col-span-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10">
              <Sparkles className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-white">Adaptive Roadmap</h3>
            <p className="text-zinc-400">Personalized timeline from registration to result tracking based on your district.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
