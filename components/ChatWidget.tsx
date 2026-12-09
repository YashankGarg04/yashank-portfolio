"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, Send, Sparkles, X } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

/** Navbar trigger: window.dispatchEvent(new CustomEvent("open-chat")) */
export const OPEN_CHAT_EVENT = "open-chat";

const DEFAULT_CHIPS = ["What has Yashank built?", "What's his tech stack?", "How can I contact him?"];
const GREETING = "Hi! Ask me anything about Yashank's work, skills, or experience.";

export default function ChatWidget({ chips = DEFAULT_CHIPS }: { chips?: string[] }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const openHandler = () => setOpen(true);
    const keyHandler = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener(OPEN_CHAT_EVENT, openHandler);
    window.addEventListener("keydown", keyHandler);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, openHandler);
      window.removeEventListener("keydown", keyHandler);
    };
  }, []);

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, loading]);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || loading) return;
      const next: Msg[] = [...messages, { role: "user", content }];
      setMessages(next);
      setInput("");
      setLoading(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: next }),
        });
        const data = await res.json();
        setMessages((m) => [...m, { role: "assistant", content: data.reply ?? "Sorry, something went wrong. Please try again." }]);
      } catch {
        setMessages((m) => [...m, { role: "assistant", content: "Network error. Please try again." }]);
      } finally {
        setLoading(false);
      }
    },
    [messages, loading]
  );

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <div
        role="dialog"
        aria-label="AI assistant"
        aria-hidden={!open}
        className={[
          "absolute bottom-16 right-0 flex h-[min(600px,75dvh)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-xl border border-border bg-card text-fg shadow-2xl sm:w-[380px]",
          "origin-bottom-right transition-[opacity,transform,visibility] duration-200",
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible translate-y-2 scale-95 opacity-0",
        ].join(" ")}
      >
        <header className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Sparkles className="h-4 w-4" aria-hidden />
            Ask about Yashank
            <span className="ml-1 flex items-center gap-1.5 font-mono text-[11px] font-normal text-muted">
              <span className="h-2 w-2 rounded-full bg-status" aria-hidden /> online
            </span>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="rounded-md p-1 text-muted transition hover:bg-border/60 hover:text-fg"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm" aria-live="polite">
          <Bubble role="assistant">{GREETING}</Bubble>

          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {chips.map((c) => (
                <button
                  key={c}
                  onClick={() => send(c)}
                  className="rounded-full border border-border px-3 py-1.5 text-xs text-muted transition hover:border-accent hover:text-fg"
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {messages.map((m, i) => <Bubble key={i} role={m.role}>{m.content}</Bubble>)}

          {loading && (
            <div className="flex w-fit gap-1 rounded-xl bg-border/40 px-3 py-2.5" aria-label="Assistant is typing">
              {[0, 150, 300].map((d) => (
                <span key={d} className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted" style={{ animationDelay: `${d}ms` }} />
              ))}
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); send(input); }}
          className="flex items-center gap-2 border-t border-border p-3"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            placeholder="Ask a question…"
            aria-label="Message"
            className="min-w-0 flex-1 rounded-lg border border-border bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted/70 focus:border-accent"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send"
            className="rounded-lg bg-accent p-2.5 text-white transition disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={open}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-fg text-bg shadow-lg transition hover:scale-105"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
        <span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-status" aria-hidden />
      </button>
    </div>
  );
}

function Bubble({ role, children }: { role: Msg["role"]; children: React.ReactNode }) {
  const isUser = role === "user";
  return (
    <div className={isUser ? "flex justify-end" : "flex justify-start"}>
      <div
        className={[
          "max-w-[85%] whitespace-pre-wrap rounded-xl px-3.5 py-2.5 leading-relaxed",
          isUser ? "bg-accent text-white" : "bg-border/40 text-fg",
        ].join(" ")}
      >
        {children}
      </div>
    </div>
  );
}