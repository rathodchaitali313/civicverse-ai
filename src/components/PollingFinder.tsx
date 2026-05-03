"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Search, Info } from "lucide-react";
import { useState } from "react";

export default function PollingFinder() {
  const [address, setAddress] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<null | Record<string, string>>(null);

  const handleSearch = () => {
    if (!address.trim()) return;
    setIsSearching(true);
    // Mocking a search result
    setTimeout(() => {
      setResult({
        name: "Central High School - Gym A",
        address: "123 Civic Avenue, District 4, Metropolis",
        distance: "0.8 miles away",
        waitTime: "15-20 mins",
        status: "Open",
        hours: "7:00 AM - 6:00 PM"
      });
      setIsSearching(false);
    }, 1200);
  };

  return (
    <section id="intelligence" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Find Your <span className="text-primary">Polling Station</span>
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Real-time station locator with live queue wait-time estimation.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="glass-card rounded-[2.5rem] p-8 border border-white/10">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your zip code or address..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <button 
                onClick={handleSearch}
                disabled={isSearching}
                className="bg-primary text-black font-bold px-8 py-4 rounded-2xl hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                {isSearching ? (
                  <div className="h-5 w-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Navigation className="h-5 w-5" />
                    Locate Station
                  </>
                )}
              </button>
            </div>

            {result ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{result.name}</h3>
                      <p className="text-zinc-400">{result.address}</p>
                      <span className="inline-block mt-2 text-xs font-bold text-primary uppercase tracking-widest">{result.distance}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-white/5 p-4 border border-white/5">
                      <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Live Wait Time</p>
                      <p className="text-lg font-bold text-accent">{result.waitTime}</p>
                    </div>
                    <div className="rounded-2xl bg-white/5 p-4 border border-white/5">
                      <p className="text-[10px] text-zinc-500 uppercase font-bold mb-1">Status</p>
                      <p className="text-lg font-bold text-green-400">{result.status}</p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-blue-500/5 p-4 border border-blue-500/10 flex items-start gap-3">
                    <Info className="h-5 w-5 text-blue-400 shrink-0" />
                    <p className="text-xs text-blue-400">
                      Voter ID required for entry. Ensure you carry your physical card or digital equivalent.
                    </p>
                  </div>
                </div>

                <div className="relative h-[300px] rounded-3xl overflow-hidden border border-white/10 group">
                   {/* This would be the Google Map. Using a styled div for now. */}
                   <div className="absolute inset-0 bg-[#0a0a0a] flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="h-10 w-10 text-primary mx-auto mb-2 animate-bounce" />
                        <span className="text-xs text-zinc-600 font-medium">Interactive Map Loading...</span>
                      </div>
                   </div>
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                   <div className="absolute bottom-4 left-4">
                      <button className="bg-white/10 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full border border-white/20 hover:bg-white/20 transition-colors">
                        Open in Google Maps
                      </button>
                   </div>
                </div>
              </motion.div>
            ) : (
              <div className="py-12 text-center">
                <div className="h-16 w-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                   <MapPin className="h-8 w-8 text-zinc-700" />
                </div>
                <p className="text-zinc-500">Search for your location to view nearby stations.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
