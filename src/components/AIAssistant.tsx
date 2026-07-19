import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Message = {
  id: string;
  role: 'user' | 'ai';
  content: string;
};

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'ai',
      content: 'Hey there! Need help leveling up your profile? I can generate an awesome bio, come up with catchy gamertags, or suggest a layout based on your main games. What are you looking for?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages = [...messages, { id: Date.now().toString(), role: 'user' as const, content: userMessage }];
    setMessages(newMessages);
    setIsTyping(true);

    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMessage }),
      });

      if (!response.body) throw new Error('No response body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let aiContent = '';
      const aiMessageId = Date.now().toString() + '-ai';

      setMessages(prev => [...prev, { id: aiMessageId, role: 'ai', content: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value);
        const lines = chunk.split('\n\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.replace('data: ', '');
            if (data === '[DONE]') break;
            
            try {
              const parsed = JSON.parse(data);
              if (parsed.text) {
                aiContent += parsed.text;
                setMessages(prev => prev.map(msg => 
                  msg.id === aiMessageId ? { ...msg, content: aiContent } : msg
                ));
              } else if (parsed.error) {
                console.error(parsed.error);
                aiContent += `\n\n[Error: ${parsed.error}]`;
                setMessages(prev => prev.map(msg => 
                  msg.id === aiMessageId ? { ...msg, content: aiContent } : msg
                ));
              }
            } catch (e) {
              console.error("Failed to parse SSE data", e);
            }
          }
        }
      }
    } catch (error) {
      console.error('Error generating AI response:', error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: "Sorry, I'm having trouble connecting to the mainframe right now." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const suggestions = [
    "Write a funny bio for a Valorant player",
    "Give me 5 cool gamertags",
    "Write a professional esports bio"
  ];

  return (
    <div className="flex flex-col h-full h-[600px] border border-white/10 rounded-3xl bg-black/40 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 to-transparent pointer-events-none" />
      
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center gap-3 bg-white/5 backdrop-blur-sm z-10">
        <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
          <Sparkles className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <h2 className="font-bold uppercase tracking-widest text-sm text-white">Profile AI</h2>
          <p className="text-xs text-purple-400 font-medium">Ready to assist</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 z-10 custom-scrollbar">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 border ${
                  msg.role === 'user' 
                    ? 'bg-blue-500/20 border-blue-500/30' 
                    : 'bg-purple-500/20 border-purple-500/30'
                }`}>
                  {msg.role === 'user' ? <User className="w-4 h-4 text-blue-400" /> : <Bot className="w-4 h-4 text-purple-400" />}
                </div>
                <div className={`p-4 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-blue-600/20 text-blue-50 rounded-tr-sm border border-blue-500/20'
                    : 'bg-white/5 text-gray-200 rounded-tl-sm border border-white/10'
                }`}>
                  <p className="text-sm font-medium whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
             <div className="flex gap-3">
               <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 border border-purple-500/30">
                  <Bot className="w-4 h-4 text-purple-400" />
               </div>
               <div className="p-4 rounded-2xl bg-white/5 rounded-tl-sm border border-white/10 flex items-center gap-2">
                 <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                 <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                 <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
               </div>
             </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white/5 backdrop-blur-sm border-t border-white/10 z-10">
        <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar pb-2">
          {suggestions.map((sug, i) => (
             <button
                key={i}
                onClick={() => setInput(sug)}
                className="whitespace-nowrap px-4 py-2 rounded-full bg-black/40 border border-white/10 text-xs font-bold text-gray-400 hover:text-white hover:border-purple-500 transition-colors uppercase tracking-widest"
             >
                {sug}
             </button>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-black/60 border border-white/10 rounded-full px-6 py-4 text-sm font-medium text-white focus:outline-none focus:border-purple-500 transition-colors placeholder:text-gray-600"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 disabled:opacity-50 transition-all hover:shadow-[0_0_20px_white] shrink-0"
          >
            <Send className="w-5 h-5 ml-1" />
          </button>
        </form>
      </div>
    </div>
  );
}
