"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { suggestedQuestions } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types";

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Custom event listener to open from other sections (e.g. Hero CTA)
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-assistant", handleOpen);

    // Initial greeting
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content:
          "Hi! I am Harsh's AI Assistant. I can answer questions about his technology stack, experience, and the engineering decisions behind his projects. Ask me anything!",
        timestamp: new Date(),
      },
    ]);

    return () => window.removeEventListener("open-assistant", handleOpen);
  }, []);

  // Handle clicking anchor hash triggers
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#assistant") {
        setIsOpen(true);
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange(); // Run on mount

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isGenerating]);

  // Trap focus & escape key when open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden"; // disable scroll
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isGenerating) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsGenerating(true);

    const assistantMsgId = `assistant-${Date.now()}`;
    const initialAssistantMsg: ChatMessage = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      timestamp: new Date(),
      isStreaming: true,
    };

    setMessages((prev) => [...prev, initialAssistantMsg]);

    try {
      const response = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || "Failed to generate answer");
      }

      if (!response.body) {
        throw new Error("No response body stream available");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let completeText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const token = decoder.decode(value);
        completeText += token;

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId
              ? { ...m, content: completeText, isStreaming: true }
              : m
          )
        );
      }

      // Finish streaming state
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId ? { ...m, isStreaming: false } : m
        )
      );
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      // Remove loading bubble on failure
      setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSuggestionClick = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40 no-print">
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="h-14 w-14 rounded-full shadow-xl bg-accent text-accent-foreground hover:bg-accent-hover hover:scale-105 transition-all duration-300 flex items-center justify-center cursor-pointer border border-accent/20"
          aria-label="Open AI Assistant"
        >
          <MessageSquare className="h-6 w-6" />
        </Button>
      </div>

      {/* Overlay Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm no-print">
            {/* Focus trap backdrop */}
            <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-lg z-10"
            >
              <Card className="border border-border/80 bg-card shadow-2xl flex flex-col h-[600px] overflow-hidden">
                {/* Header */}
                <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 py-4 bg-muted/30">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <CardTitle className="text-sm font-semibold">Harsh Verma AI</CardTitle>
                      <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Grounded Portfolio Knowledge
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close Assistant"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </CardHeader>

                {/* Content */}
                <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={cn(
                        "flex flex-col max-w-[85%] rounded-lg px-4 py-2.5 text-sm",
                        msg.role === "user"
                          ? "bg-accent text-accent-foreground ml-auto"
                          : "bg-muted/80 text-foreground mr-auto border border-border/40"
                      )}
                    >
                      <div className="whitespace-pre-wrap leading-relaxed prose prose-invert prose-sm">
                        {msg.content}
                        {msg.isStreaming && msg.content === "" && (
                          <span className="flex items-center gap-1.5 py-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-bounce [animation-delay:-0.3s]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-bounce [animation-delay:-0.15s]" />
                            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-bounce" />
                          </span>
                        )}
                      </div>
                      <span className="mt-1 text-[9px] text-muted-foreground/60 block text-right self-end select-none">
                        {msg.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  ))}

                  {/* Error State */}
                  {error && (
                    <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3 text-xs text-destructive flex items-center justify-between">
                      <span>{error}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSendMessage(messages[messages.length - 1]?.content || "")}
                        className="h-7 px-2 hover:bg-destructive/10 text-destructive"
                      >
                        <RefreshCw className="h-3 w-3 mr-1" />
                        Retry
                      </Button>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </CardContent>

                {/* Suggested Questions */}
                {messages.length === 1 && !isGenerating && (
                  <div className="px-4 py-2 bg-muted/10 border-t border-border/30">
                    <p className="text-[10px] uppercase font-semibold tracking-wider text-muted-foreground/80 mb-2">
                      Suggested Questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {suggestedQuestions.map((q) => (
                        <button
                          key={q.label}
                          onClick={() => handleSuggestionClick(q.question)}
                          className="rounded-full border border-border/80 bg-background hover:bg-muted hover:border-accent/30 text-xs px-3 py-1 text-muted-foreground hover:text-foreground transition-all duration-200 cursor-pointer"
                        >
                          {q.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer Input */}
                <CardFooter className="p-3 border-t border-border/50 bg-muted/20">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendMessage(input);
                    }}
                    className="flex w-full items-center gap-2"
                  >
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask about projects, skills, RAG setup..."
                      disabled={isGenerating}
                      className="flex-1 bg-background border border-border/60 rounded-lg px-3 py-2.5 text-sm outline-none transition-all duration-200 focus:border-accent focus:ring-1 focus:ring-accent disabled:opacity-50"
                    />
                    <Button
                      type="submit"
                      disabled={isGenerating || !input.trim()}
                      size="icon"
                      className="shrink-0 h-10 w-10 bg-accent text-accent-foreground hover:bg-accent-hover"
                    >
                      {isGenerating ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </Button>
                  </form>
                </CardFooter>
              </Card>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
