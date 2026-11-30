'use client';

import { useEffect, useState } from 'react';
import { Send, MessageSquare } from 'lucide-react';
import { apiGet, apiPost } from '@/lib/api';

interface SupportMessage {
  id: string;
  sender: string;
  text: string;
  createdAt: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    void apiGet<Array<{ messages: SupportMessage[] }>>('/support/conversations')
      .then((conversations) => setMessages(conversations[0]?.messages ?? []))
      .catch(() => setMessages([]));
  }, []);

  const send = async () => {
    const text = input.trim();
    if (!text) return;
    setInput('');
    try {
      const result = await apiPost<{ message: SupportMessage }>('/support/messages', { text });
      setMessages((current) => [...current, result.message]);
    } catch {
      setInput(text);
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <h1 className="font-serif text-3xl font-bold mb-6">Messages</h1>
      <div className="bg-white rounded-2xl border border-gray-100 flex flex-col h-[600px]">
        <div className="p-4 border-b flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#C89B3C] flex items-center justify-center"><MessageSquare className="w-5 h-5 text-white" /></div>
          <div><p className="font-medium">Customer Support</p><p className="text-xs text-green-600">Online</p></div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.length === 0 && <p className="text-sm text-gray-500 text-center py-8">No messages yet.</p>}
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'USER' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm ${msg.sender === 'USER' ? 'bg-[#C89B3C] text-white' : 'bg-gray-100'}`}>
                <p>{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.sender === 'USER' ? 'text-white/70' : 'text-gray-400'}`}>{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t flex gap-2">
          <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && void send()} placeholder="Type a message..." className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#C89B3C]" />
          <button onClick={() => void send()} className="w-10 h-10 bg-[#C89B3C] text-white rounded-lg flex items-center justify-center"><Send className="w-4 h-4" /></button>
        </div>
      </div>
    </div>
  );
}
