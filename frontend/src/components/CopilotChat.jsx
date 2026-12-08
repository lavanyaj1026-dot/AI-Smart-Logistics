import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, ShieldCheck } from 'lucide-react';

export default function CopilotChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! I am your AI Logistics Copilot for Northeast India. Ask me about safe corridors, landslide windows, or vehicle suitability.',
      card: null
    }
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');

    // Generate rich response card
    setTimeout(() => {
      let botResponse = {
        sender: 'bot',
        text: `Analysis for "${userMsg}":`,
        card: {
          recommendedRoute: "NH-27 / NH-37 via Silchar & Jiribam Bypass",
          eta: "16.5 Hours",
          risk: "LOW (24% Landslide Hazard)",
          cost: "INR 9,200",
          vehicle: " Tata Signa 2823.K (Compliant)",
          reason: "Silchar lowland valley corridor avoids high-elevation landslips during monsoon cloudbursts."
        }
      };
      setMessages(prev => [...prev, botResponse]);
    }, 600);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="p-3.5 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-glow-cyan hover:scale-105 transition-all flex items-center gap-2"
        >
          <Bot className="w-6 h-6" />
          <span className="hidden sm:inline font-mono text-xs font-bold text-slate-950">AI COPILOT</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[480px] bg-[#0f172a] border border-cyan-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl">
          
          {/* Header */}
          <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-cyan-400" />
              <h3 className="font-mono text-xs font-bold text-white">AI LOGISTICS COPILOT</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 text-xs">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-xl ${
                  m.sender === 'user' 
                    ? 'bg-cyan-500 text-slate-950 font-medium rounded-br-none' 
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                }`}>
                  <p>{m.text}</p>
                  
                  {/* Rich Card Output */}
                  {m.card && (
                    <div className="mt-2.5 p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1.5 font-mono text-[11px] text-slate-300">
                      <div className="flex items-center gap-1 text-cyan-400 font-bold">
                        <ShieldCheck className="w-3.5 h-3.5" /> {m.card.recommendedRoute}
                      </div>
                      <div className="grid grid-cols-2 gap-1 text-[10px] text-slate-400 border-y border-slate-800 py-1">
                        <span>ETA: <strong className="text-white">{m.card.eta}</strong></span>
                        <span>Risk: <strong className="text-emerald-400">{m.card.risk}</strong></span>
                        <span>Cost: <strong className="text-white">{m.card.cost}</strong></span>
                        <span>Vehicle: <strong className="text-white">{m.card.vehicle}</strong></span>
                      </div>
                      <p className="text-[10px] text-slate-400 italic">{m.card.reason}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-2 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask Copilot (e.g. Guwahati to Imphal route)..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-cyan-500"
            />
            <button type="submit" className="p-2 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400">
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
}
