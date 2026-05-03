"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock, MapPin, UserPlus, ClipboardCheck, Vote as VoteIcon } from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Registration",
    description: "Ensure you are on the electoral roll. Check status or register now.",
    icon: UserPlus,
    status: "completed",
    date: "Available Now",
  },
  {
    id: 2,
    title: "Verification",
    description: "Verify your details and polling station assignment.",
    icon: ClipboardCheck,
    status: "current",
    date: "By Oct 15",
  },
  {
    id: 3,
    title: "Polling Day",
    description: "Locate your station and view live wait-time estimates.",
    icon: MapPin,
    status: "upcoming",
    date: "Nov 5",
  },
  {
    id: 4,
    title: "Result Tracking",
    description: "Real-time updates and authenticated result announcements.",
    icon: VoteIcon,
    status: "upcoming",
    date: "Nov 8",
  },
];

export default function Journey() {
  return (
    <section id="platform" className="py-24 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your <span className="text-primary">Electoral Journey</span>
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            A personalized, step-by-step guide to exercising your democratic rights.
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl">
          {/* Vertical Line */}
          <div className="absolute left-[23px] top-0 h-full w-0.5 bg-white/10 sm:left-1/2 sm:-ml-px" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center justify-between sm:flex-row ${
                  index % 2 === 0 ? "sm:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className="flex flex-1 items-center justify-center sm:w-1/2">
                  <div className="glass-card w-full max-w-sm rounded-3xl p-6 sm:p-8">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-widest text-primary">
                        {step.date}
                      </span>
                      {step.status === "completed" && (
                        <CheckCircle2 className="h-5 w-5 text-accent" />
                      )}
                      {step.status === "current" && (
                        <Clock className="h-5 w-5 text-primary animate-pulse" />
                      )}
                      {step.status === "upcoming" && (
                        <Circle className="h-5 w-5 text-zinc-600" />
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-zinc-400">{step.description}</p>
                    <button className="mt-6 text-sm font-bold text-primary hover:underline">
                      View Details &rarr;
                    </button>
                  </div>
                </div>

                {/* Icon in middle */}
                <div className="absolute left-0 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 ring-4 ring-background sm:left-1/2 sm:-ml-6">
                  <step.icon className={`h-6 w-6 ${step.status === 'completed' ? 'text-accent' : step.status === 'current' ? 'text-primary' : 'text-zinc-600'}`} />
                </div>

                {/* Empty space for alignment */}
                <div className="hidden sm:block sm:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
