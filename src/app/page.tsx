import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import ChatBot from "@/components/ChatBot";
import MisinformationShield from "@/components/MisinformationShield";
import PollingFinder from "@/components/PollingFinder";
import Roadmap from "@/components/Roadmap";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between overflow-x-hidden">
      <Navbar />
      <Hero />
      <Journey />
      <PollingFinder />
      <MisinformationShield />
      <Roadmap />
      <ChatBot />
      
      {/* Footer or Bottom Section */}





      <footer className="w-full border-t border-white/5 py-12">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-zinc-500">
            &copy; 2026 CivicVerse AI. Secure. Non-Partisan. Democratic.
          </p>
        </div>
      </footer>
    </main>
  );
}

