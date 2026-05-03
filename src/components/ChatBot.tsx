"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, X, Bot, User, Sparkles } from "lucide-react";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your CivicVerse Assistant. How can I help you today?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = { id: Date.now(), text: input, sender: "user" };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");

    const botMsgId = Date.now() + 1;
    setMessages((prev) => [
      ...prev,
      { 
        id: botMsgId, 
        text: "Thinking...", 
        sender: "bot",
        isAnalyzing: true
      }
    ]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages })
      });
      
      const data = await response.json();
      
      setMessages((prev) => 
        prev.map(m => m.id === botMsgId ? { ...m, text: data.reply || data.error || "Sorry, I couldn't process that.", isAnalyzing: false } : m)
      );
    } catch {
      setMessages((prev) => 
        prev.map(m => m.id === botMsgId ? { ...m, text: "An error occurred while connecting to the server.", isAnalyzing: false } : m)
      );
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-black shadow-[0_0_20px_rgba(56,189,248,0.4)]"
      >
        <MessageSquare className="h-8 w-8" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-28 right-8 z-50 flex h-[600px] w-[400px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/90 shadow-2xl backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-primary p-4 text-black">
              <div className="flex items-center gap-2">
                <Bot className="h-6 w-6" />
                <span className="font-bold">CivicVerse Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl p-4 ${
                      msg.sender === "user"
                        ? "bg-primary text-black font-medium"
                        : "bg-white/5 text-zinc-300 border border-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {msg.sender === "bot" ? <Bot className="h-4 w-4 text-primary" /> : <User className="h-4 w-4" />}
                      <span className="text-[10px] uppercase tracking-widest opacity-50">
                        {msg.sender === "bot" ? "AI Assistant" : "You"}
                      </span>
                    </div>
                    <p className="text-sm">
                      {msg.text}
                      {/* @ts-expect-error - Custom property added to message object */}
                      {msg.isAnalyzing && (
                        <span className="ml-2 inline-flex gap-1">
                          <span className="h-1 w-1 rounded-full bg-primary animate-bounce" />
                          <span className="h-1 w-1 rounded-full bg-primary animate-bounce [animation-delay:0.2s]" />
                          <span className="h-1 w-1 rounded-full bg-primary animate-bounce [animation-delay:0.4s]" />
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-white/10 p-4 bg-white/5">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900 px-4 py-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask about registration, polling stations..."
                  className="flex-1 bg-transparent text-sm text-white focus:outline-none"
                />
                <button 
                  onClick={handleSend}
                  className="rounded-full bg-primary p-2 text-black"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2 flex items-center justify-center gap-1">
                <Sparkles className="h-3 w-3 text-accent" />
                <span className="text-[10px] text-zinc-500 uppercase">Powered by Gemini 2.0 Flash</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
