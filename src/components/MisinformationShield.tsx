"use client";

import { motion } from "framer-motion";
import { ShieldCheck, AlertTriangle, CheckCircle, Search, Info } from "lucide-react";

export default function MisinformationShield() {
  return (
    <section id="security" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 -z-10 h-[600px] w-[600px] -translate-y-1/2 translate-x-1/2 rounded-full bg-accent/5 blur-[100px]" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5">
              <ShieldCheck className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">Security & Trust</span>
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              The <span className="text-accent">Misinformation Shield</span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              In an era of deepfakes and digital deception, CivicVerse AI acts as your personal fact-checker. 
              Every claim is grounded in official government APIs and authenticated electoral data.
            </p>
            
            <div className="mt-10 space-y-6">
              {[
                { icon: Search, title: "Real-time Verification", desc: "Cross-references claims with Google Fact Check Explorer." },
                { icon: Info, title: "Grounded Sources", desc: "Direct links to official Electoral Commission documents." },
                { icon: CheckCircle, title: "Non-Partisan AI", desc: "Strict guardrails to ensure neutral, unbiased guidance." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10">
                    <item.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{item.title}</h4>
                    <p className="text-sm text-zinc-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass-card rounded-[2.5rem] p-8 lg:p-12 border border-accent/20">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500">Shield Analysis: Active</span>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl bg-white/5 p-4 border border-white/5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 shrink-0 mt-1" />
                    <div>
                      <p className="text-sm font-medium text-zinc-300 italic">&quot;Is it true that polling stations are closing early today due to weather?&quot;</p>
                    </div>
                  </div>
                </div>

                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="h-1 bg-accent/30 rounded-full"
                />

                <div className="rounded-2xl bg-accent/10 p-6 border border-accent/20">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-6 w-6 text-black" />
                    </div>
                    <div>
                      <h5 className="font-bold text-accent mb-1">Claim Verified: FALSE</h5>
                      <p className="text-sm text-zinc-300">
                        Official source (ECI) confirms polling stations will remain open until 6:00 PM. No closures reported.
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-xs font-bold text-accent">
                        <span>SOURCE: ECI.GOV.IN</span>
                        <div className="h-1 w-1 rounded-full bg-accent" />
                        <span>VERIFIED 2M AGO</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 h-24 w-24 bg-accent/20 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-32 w-32 bg-primary/20 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
