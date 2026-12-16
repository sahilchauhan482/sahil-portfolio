'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeProvider';
import { site } from '@/lib/data';
import { playAlienBlip, playDigitalChime } from '../lib/audio';

// =========================================================================
//  Ask Sahil — Gemini-powered portfolio assistant
//  The API key lives only on the server (/api/chat); the browser never sees it.
// =========================================================================

interface Message {
  role: 'user' | 'bot';
  text: string;
}

interface ApiHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

// Quick questions
const quickQuestions = [
  'What tech does Sahil use?',
  'Where is Sahil based?',
  'Tell me about the experience',
  'Contact info',
];

const FALLBACK_MESSAGE = `Main abhi connect nahi kar paaya. Aap seedha ${site.email} par email kar sakte hain — Sahil khud reply karenge.`;

export default function PortfolioChat() {
  const { soundEnabled } = useTheme();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text: `👋 Hi! I'm Ask Sahil, the AI assistant for ${site.name}. Ask me about his skills, projects, experience, or services.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const busyRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    const query = text.trim();
    if (!query || busyRef.current) return;

    busyRef.current = true;
    setInput('');
    setIsTyping(true);

    if (soundEnabled) playAlienBlip();

    const history: ApiHistoryMessage[] = messages
      .filter((msg, index) => !(index === 0 && msg.role === 'bot'))
      .map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.text,
      }));

    history.push({ role: 'user', content: query });
    setMessages((prev) => [...prev, { role: 'user', text: query }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-8) }),
      });

      let data: { reply?: string; error?: string } = {};
      try {
        data = (await response.json()) as { reply?: string; error?: string };
      } catch {
        // Non-JSON response (proxy error, HTML error page, etc.)
      }

      if (!response.ok || !data.reply) {
        throw new Error(data.error || FALLBACK_MESSAGE);
      }

      setMessages((prev) => [...prev, { role: 'bot', text: data.reply as string }]);
      if (soundEnabled) playDigitalChime(0.02);
    } catch (error) {
      const message = error instanceof Error && error.message ? error.message : FALLBACK_MESSAGE;
      const text = message.includes(site.email) ? message : `${message}\n\n📧 ${site.email}`;
      setMessages((prev) => [...prev, { role: 'bot', text }]);
    } finally {
      busyRef.current = false;
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSend(input);
    }
  };

  return (
    <>
      {/* Floating chat button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring', stiffness: 260, damping: 20 }}
        onClick={() => {
          if (soundEnabled) playDigitalChime(0.02);
          setOpen((o) => !o);
        }}
        aria-label="Open portfolio chat"
        className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-accent-cyan/30 bg-gradient-to-br from-accent-cyan/20 to-accent-violet/20 text-xl shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:shadow-[0_0_24px_rgba(34,211,238,0.3)]"
      >
        <motion.span
          animate={{ y: [0, -3, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
        >
          💬
        </motion.span>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30, x: 0 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30, x: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-20 right-4 z-50 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-white/15 bg-base-raised/95 shadow-2xl backdrop-blur-xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="text-lg">🤖</span>
                <div>
                  <h3 className="text-sm font-bold text-ink">Ask Sahil</h3>
                  <p className="text-[10px] text-ink-faint">
                    Powered by Gemini AI · can make mistakes
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close portfolio chat"
                className="rounded-lg p-1.5 text-ink-muted hover:bg-white/5 hover:text-ink transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div
              className="h-[320px] overflow-y-auto px-3 py-3 space-y-3 scrollbar-thin"
              role="log"
              aria-live="polite"
              aria-label="Chat messages"
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-accent-cyan/15 text-ink rounded-tr-md border border-accent-cyan/20'
                        : 'bg-white/5 text-ink-muted rounded-tl-md border border-white/10'
                    }`}
                  >
                    <span style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</span>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="rounded-2xl rounded-tl-md bg-white/5 border border-white/10 px-3.5 py-2.5">
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/60 animate-bounce" style={{ animationDelay: '200ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/60 animate-bounce" style={{ animationDelay: '400ms' }} />
                    </span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick questions */}
            <div className="flex gap-1.5 overflow-x-auto px-3 py-2 border-t border-white/5 scrollbar-thin">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => void handleSend(q)}
                  disabled={isTyping}
                  className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-ink-faint hover:bg-white/10 hover:text-ink-muted disabled:opacity-40 transition-colors whitespace-nowrap"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 border-t border-white/10 p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything..."
                maxLength={500}
                autoComplete="off"
                aria-label="Ask a question about Sahil"
                className="flex-1 rounded-xl border border-white/10 bg-black/20 px-3.5 py-2 text-sm text-ink placeholder:text-ink-faint outline-none focus:border-accent-cyan/40 transition-colors"
                disabled={isTyping}
              />
              <button
                onClick={() => void handleSend(input)}
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="rounded-xl bg-accent-cyan/15 p-2.5 text-accent-cyan hover:bg-accent-cyan/25 disabled:opacity-30 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
