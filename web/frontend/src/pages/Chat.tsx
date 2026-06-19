import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useSearch } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Send, HeartPulse, User, Loader2, AlertTriangle, ArrowLeft, RotateCcw, LogOut, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "@/hooks/useAuth";
import { logout } from "@/lib/auth";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const QUICK_QUESTIONS = [
  "What are common cold symptoms?",
  "How do I manage high blood pressure?",
  "What foods boost immunity?",
  "When should I see a doctor for a headache?",
];

const BASE_URL = import.meta.env.BASE_URL.replace(/\/$/, "");

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  content: "Hello! I'm MediDoc AI, your personal health assistant. I can help you understand symptoms, provide health information, and offer wellness guidance.\n\n⚠️ **Important:** I provide general health information only — not medical diagnosis or treatment. Always consult a qualified healthcare professional for medical advice. In emergencies, call 911 immediately.\n\nHow can I help you today?",
};

export default function Chat() {
  const [, setLocation] = useLocation();
  const search = useSearch();
  const { user, isLoggedIn } = useAuth();

  const serviceParam = new URLSearchParams(search).get("service") ?? "";

  useEffect(() => {
    if (!isLoggedIn) setLocation("/login");
  }, [isLoggedIn]);

  const serviceWelcome: Message = serviceParam
    ? {
        id: "welcome",
        role: "assistant",
        content: `Hello! I'm MediDoc AI, ready to help you with **${serviceParam}**.\n\nI'll focus specifically on this area — ask me anything related to it!\n\n⚠️ **Important:** I provide general health information only — not medical diagnosis or treatment. Always consult a qualified healthcare professional for medical advice. In emergencies, call 911 immediately.`,
      }
    : WELCOME;

  const [messages, setMessages] = useState<Message[]>([serviceWelcome]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(content: string) {
    if (!content.trim() || isStreaming) return;

    const userMessage: Message = { id: crypto.randomUUID(), role: "user", content: content.trim() };
    const assistantId = crypto.randomUUID();
    const assistantMessage: Message = { id: assistantId, role: "assistant", content: "" };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
    setIsStreaming(true);

    const history = messages
      .filter((m) => m.id !== "welcome")
      .map((m) => ({ role: m.role, content: m.content }));
    history.push({ role: "user", content: content.trim() });

    try {
      const resp = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!resp.ok) {
        let errMsg = "I encountered an error. Please try again.";
        try {
          const data = await resp.json();
          if (data?.error) errMsg = data.error;
        } catch {}
        setMessages((prev) => prev.map((m) => m.id === assistantId ? { ...m, content: errMsg } : m));
        return;
      }

      if (!resp.body) throw new Error("No response body");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const parsed = JSON.parse(line.slice(6));
            if (parsed.content) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, content: m.content + parsed.content } : m
                )
              );
            }
            if (parsed.error) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, content: parsed.error } : m
                )
              );
            }
          } catch {}
        }
      }
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: "Connection error. Please check your internet and try again." }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  function handleSignOut() {
    logout();
    setLocation("/login");
  }

  function formatContent(content: string) {
    return content
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br />");
  }

  if (!isLoggedIn) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center gap-4 sticky top-0 z-10">
        <Link href="/">
          <Button variant="ghost" size="icon" className="text-slate-600 hover:text-blue-600">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex items-center gap-3 flex-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center shadow-md">
            <HeartPulse className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 text-sm">MediDoc AI</h1>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              <span className="text-xs text-slate-500">Online · Medical AI Assistant</span>
            </div>
          </div>
        </div>
        {serviceParam ? (
          <Badge className="text-xs bg-blue-100 text-blue-700 border-blue-200 hidden sm:flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> {serviceParam}
          </Badge>
        ) : (
          <Badge variant="outline" className="text-xs border-amber-200 text-amber-700 bg-amber-50 hidden sm:flex">
            <AlertTriangle className="w-3 h-3 mr-1" /> Not a substitute for medical advice
          </Badge>
        )}
        <div className="flex items-center gap-2">
          {user && (
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-600">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className="font-medium">{user.name}</span>
            </div>
          )}
          <Button variant="ghost" size="icon" onClick={() => setMessages([WELCOME])} title="New conversation" className="text-slate-500 hover:text-blue-600">
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={handleSignOut} title="Sign out" className="text-slate-500 hover:text-red-500">
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Messages */}
      <ScrollArea className="flex-1 px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === "assistant"
                    ? "bg-gradient-to-br from-blue-600 to-teal-500"
                    : "bg-gradient-to-br from-slate-600 to-slate-700"
                }`}>
                  {msg.role === "assistant"
                    ? <HeartPulse className="w-4 h-4 text-white" />
                    : <User className="w-4 h-4 text-white" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-tr-sm"
                    : "bg-white border border-slate-200 text-slate-800 rounded-tl-sm shadow-sm"
                }`}>
                  {msg.content === "" && msg.role === "assistant" ? (
                    <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                  ) : (
                    <span dangerouslySetInnerHTML={{ __html: formatContent(msg.content) }} />
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Quick questions */}
      {messages.length === 1 && (
        <div className="px-4 pb-2">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs text-slate-500 mb-2 text-center">Quick questions</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-xs bg-white border border-slate-200 rounded-full px-3 py-1.5 text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors shadow-sm"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="bg-white/90 backdrop-blur-md border-t border-slate-200 px-4 py-4">
        <div className="max-w-3xl mx-auto flex gap-3 items-end">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about symptoms, medications, health tips..."
            className="min-h-[44px] max-h-[140px] resize-none rounded-xl border-slate-200 focus:border-blue-400 bg-white text-sm"
            rows={1}
            disabled={isStreaming}
          />
          <Button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isStreaming}
            size="icon"
            className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 flex-shrink-0 shadow-md"
          >
            {isStreaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
