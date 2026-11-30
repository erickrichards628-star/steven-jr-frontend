'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Mic, ImagePlus, Headphones, Bot } from 'lucide-react';
import { aiResponses, aiSuggestions, products } from '@/lib/data';
import { ChatMessage } from '@/lib/types';
import Link from 'next/link';

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm0',
      role: 'assistant',
      content: 'Hello! I\'m Stella, your AI design assistant. I can help you find furniture, suggest room designs, recommend products within your budget, and answer questions. How can I help you today?',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const getResponse = (text: string): string => {
    const lower = text.toLowerCase();
    if (lower.includes('sofa') || lower.includes('couch') || lower.includes('living')) return aiResponses.sofa;
    if (lower.includes('bed') || lower.includes('bedroom') || lower.includes('sleep')) return aiResponses.bedroom;
    if (lower.includes('budget') || lower.includes('price') || lower.includes('cost') || lower.includes('afford')) return aiResponses.budget;
    if (lower.includes('deliver') || lower.includes('ship')) return aiResponses.delivery;
    if (lower.includes('design') || lower.includes('style') || lower.includes('room')) return aiResponses.design;
    if (lower.includes('compare')) return aiResponses.compare;
    if (lower.includes('warranty') || lower.includes('guarantee')) return aiResponses.warranty;
    return aiResponses.default;
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: `m${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const response = getResponse(text);
      const aiMsg: ChatMessage = {
        id: `m${Date.now() + 1}`,
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 left-4 z-40 w-14 h-14 bg-gradient-to-br from-[#C89B3C] to-[#A07828] text-white rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 group"
        aria-label="AI Assistant"
      >
        {open ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
        {!open && <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />}
        <span className="absolute left-full ml-3 bg-[#111111] text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:block">
          Ask Stella AI
        </span>
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-20 left-4 z-40 w-[calc(100vw-2rem)] max-w-sm bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col h-[500px] max-h-[70vh] animate-scale-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#111111] to-[#1a1a1a] text-white p-4 rounded-t-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C89B3C] to-[#A07828] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold">Stella AI</h3>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full" /> Online
              </p>
            </div>
            <button onClick={() => setOpen(false)} className="ml-auto p-1.5 hover:bg-white/10 rounded-full">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} chat-bubble-in`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                    msg.role === 'user'
                      ? 'bg-[#C89B3C] text-white rounded-br-sm'
                      : 'bg-white text-gray-800 rounded-bl-sm shadow-sm border border-gray-100'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm border border-gray-100">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {aiSuggestions.slice(0, 4).map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-[#C89B3C] hover:text-white rounded-full transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-gray-100 bg-white rounded-b-2xl">
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-[#C89B3C] transition-colors" title="Upload image">
                <ImagePlus className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-[#C89B3C] transition-colors" title="Voice input">
                <Mic className="w-5 h-5" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                placeholder="Ask me anything..."
                className="flex-1 px-3 py-2 bg-gray-50 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-[#C89B3C]"
              />
              <button
                onClick={() => sendMessage(input)}
                className="w-9 h-9 bg-[#C89B3C] hover:bg-[#A07828] text-white rounded-full flex items-center justify-center transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between mt-2 px-1">
              <Link href="/contact" className="text-xs text-gray-400 hover:text-[#C89B3C] flex items-center gap-1 transition-colors">
                <Headphones className="w-3 h-3" /> Talk to a human
              </Link>
              <p className="text-[10px] text-gray-400">Powered by Stella AI</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
