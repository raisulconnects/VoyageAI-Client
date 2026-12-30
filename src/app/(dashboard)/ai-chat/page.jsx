"use client";

import { useEffect, useRef, useState } from "react";
import { HiOutlinePaperAirplane } from "react-icons/hi";
import { ChatBubble, TypingDots } from "@/components/common/Chat";
import api from "@/lib/api";
import { toast } from "sonner";

const SUGGESTIONS = [
  "What should I eat in Kyoto?",
  "Best month to see Patagonia?",
  "What do I pack for a safari?",
];

export default function AIChatPage() {
  const [messages, setMessages] = useState([
    { id: 1, role: "ai", content: "Hi there! I'm your VoyageAI assistant. I can help you find flights, recommend local restaurants, or answer any questions about your upcoming trips. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    if (messages.length > 1) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isTyping]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), role: "user", content: input };
    setMessages(prev => [...prev, userMessage]);
    
    // Store current input to send, then clear
    const currentInput = input;
    setInput("");
    setIsTyping(true);

    try {
      // Build history including the current user message, skip initial AI greeting
      const allMessages = [...messages, userMessage];
      const firstUserIdx = allMessages.findIndex((m) => m.role === "user");
      const historyToSend = allMessages.slice(firstUserIdx).map((msg) => ({
        role: msg.role === "ai" ? "model" : "user",
        content: msg.content,
      }));

      const res = await api.post("/ai/chat", { 
        message: currentInput, 
        history: historyToSend 
      });

      setMessages(prev => [
        ...prev, 
        { id: Date.now(), role: "ai", content: res.data.data.reply }
      ]);
    } catch (err) {
      toast.error(err.message || "Failed to get AI response.");
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="mx-auto flex h-[calc(100dvh-14rem)] max-w-4xl flex-col md:h-[calc(100dvh-11rem)]">
      <h1 className="page-title mb-5">Ask about your trip</h1>

      <div className="card flex min-h-0 flex-1 flex-col overflow-hidden">
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6" aria-live="polite">
          {messages.map((msg) => <ChatBubble key={msg.id} role={msg.role}>{msg.content}</ChatBubble>)}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {SUGGESTIONS.map((text) => (
                <button key={text} onClick={() => setInput(text)} className="min-h-11 rounded-full bg-sun-tint px-4 text-left font-semibold transition-colors hover:bg-sun hover:text-night dark:bg-sun dark:text-night dark:hover:bg-[#ffd566]">{text}</button>
              ))}
            </div>
          )}
          {isTyping && <TypingDots />}
          <div ref={endRef} />
        </div>

        <div className="border-t border-line p-4">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} aria-label="Your question" placeholder="Ask about food, weather, customs…" className="field" />
            <button type="submit" aria-label="Send" disabled={!input.trim() || isTyping} className="btn btn-primary px-4">
              <HiOutlinePaperAirplane className="size-5 rotate-90" />
            </button>
          </form>
          <p className="mt-2 text-sm text-muted">Answers can be wrong. Check visas, prices and opening times before you book.</p>
        </div>
      </div>
    </div>
  );
}
