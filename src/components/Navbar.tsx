"use client";

import { motion } from "framer-motion";
import { Vote, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/50 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <motion.div
            initial={{ rotate: -20, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Vote className="h-8 w-8 text-primary" />
          </motion.div>
          <span className="text-xl font-bold tracking-tight text-white">
            CivicVerse <span className="text-primary">AI</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:items-center md:gap-8">
          {["Platform", "Intelligence", "Security", "Roadmap"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {item}
            </a>
          ))}
          <button className="rounded-full bg-primary px-6 py-2 text-sm font-semibold text-black transition-all hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-zinc-400 hover:text-white"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-0 top-full w-full border-b border-white/10 bg-background/95 p-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-4">
            {["Platform", "Intelligence", "Security", "Roadmap"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-lg font-medium text-zinc-400"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="w-full rounded-full bg-primary py-3 text-lg font-semibold text-black">
              Get Started
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
