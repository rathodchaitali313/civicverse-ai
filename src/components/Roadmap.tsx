"use client";

import { motion } from "framer-motion";
import { Flag, Rocket, Globe, Shield, Zap } from "lucide-react";

const milestones = [
  {
    phase: "Phase 1",
    title: "Project Genesis",
    desc: "Initial deployment of the CivicVerse AI core architecture and basic electoral navigation.",
    status: "Completed",
    icon: Flag,
    color: "text-green-400"
  },
  {
    phase: "Phase 2",
    title: "Cognitive Expansion",
    desc: "Integration with Gemini 1.5 Pro for multi-turn conversational guidance and fact-checking.",
    status: "In Progress",
    icon: Zap,
    color: "text-primary"
  },
  {
    phase: "Phase 3",
    title: "Nationwide Scaling",
    desc: "Integration with real-time ECI/Government APIs for localized polling data and registration tracking.",
    status: "Upcoming",
    icon: Rocket,
    color: "text-purple-400"
  },
  {
    phase: "Phase 4",
    title: "Global Civic Network",
    desc: "Expanding support to international electoral bodies and adding advanced predictive analytics for voter turnout.",
    status: "Upcoming",
    icon: Globe,
    color: "text-blue-400"
  }
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 bg-white/5 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our <span className="text-primary">Strategic Roadmap</span>
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            The path toward a hyper-intelligent, global democratic infrastructure.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 hidden lg:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {milestones.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card rounded-3xl p-8 border border-white/5 flex flex-col items-center text-center group"
              >
                <div className={`h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ring-1 ring-white/10 group-hover:ring-primary/50 transition-all`}>
                  <item.icon className={`h-8 w-8 ${item.color}`} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">{item.phase}</span>
                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {item.desc}
                </p>
                <div className="mt-auto">
                   <span className={`text-[10px] font-bold px-3 py-1 rounded-full border ${item.status === 'Completed' ? 'border-green-500/20 text-green-500 bg-green-500/5' : 'border-primary/20 text-primary bg-primary/5'}`}>
                      {item.status}
                   </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 glass-card rounded-3xl p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                 <Shield className="h-6 w-6 text-accent" />
              </div>
              <div>
                 <h4 className="text-lg font-bold text-white">Security First Architecture</h4>
                 <p className="text-sm text-zinc-500">Every roadmap phase prioritizes data privacy and non-partisan neutrality.</p>
              </div>
           </div>
           <button className="bg-white text-black font-bold px-8 py-3 rounded-xl hover:bg-primary transition-colors">
              View Technical Specs
           </button>
        </div>
      </div>
    </section>
  );
}
