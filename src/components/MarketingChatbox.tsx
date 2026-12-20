import { useEffect, useRef, useState } from "react";
import { Send, Loader2, Trash2, AlertCircle, MessageSquare } from "lucide-react";
import type { AgentOutputs, BriefInput } from "../types/marketing";
import { CopyButton } from "./CopyButton";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface MarketingChatboxProps {
  brief: BriefInput;
  outputs: AgentOutputs;
}

const CHAT_STORAGE_KEY = "growthops_chat_history_v1";

const QUICK_PROMPTS = [
  "Buatkan 5 hook iklan TikTok alternatif",
  "Cek apakah anggaran bulanan saya sudah ideal",
  "Tajamkan headline landing page agar lebih persuasif",
  "Beri ide promo masuk untuk menarik prospek cepat",
];

function nowTimeLabel(): string {
  return new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function loadMessages(): ChatMessage[] {
  try {
    const raw = window.localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function MarketingChatbox({ brief, outputs }: MarketingChatboxProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadMessages());
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const hasOutputs = Object.values(outputs).some(Boolean);
  const hasBrief = Boolean(brief.productName.trim());

  useEffect(() => {
    try {
      window.localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // ignore quota errors
    }
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isSending]);

  async function sendMessage(textOverride?: string) {
    const content = (textOverride ?? input).trim();
    if (!content || isSending) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content,
      timestamp: nowTimeLabel(),
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          brief,
          outputs,
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok || !payload.reply) {
        throw new Error(
          payload.error || `Gagal mengirim pesan (${res.status}).`
        );
      }

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: payload.reply,
        timestamp: nowTimeLabel(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menghubungi asisten AI.";
      setError(message);
    } finally {
      setIsSending(false);
    }
  }

  function handleClearChat() {
    setMessages([]);
    setError(null);
    window.localStorage.removeItem(CHAT_STORAGE_KEY);
  }

  return (
    <section
      id="chat-ai"
      aria-label="Chatbox AI Konsultan Pemasaran"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
    >
      {/* Header */}
      <div className="px-5 lg:px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-navy-50/40">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-lg bg-navy-900 text-white flex items-center justify-center shrink-0">
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-navy-900 leading-snug">
              Chatbox AI Konsultan Pemasaran
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {hasOutputs
                ? `Terhubung dengan brief "${brief.productName || "bisnis Anda"}" dan hasil departemen pemasaran.`
                : hasBrief
                ? `Terhubung dengan brief "${brief.productName}". Tanyakan revisi strategi, copy, atau ide kampanye.`
                : "Diskusikan ide bisnis, revisi copy iklan, anggaran, atau strategi lanjutan secara langsung."}
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleClearChat}
            disabled={isSending}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-navy-900 hover:border-slate-300 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hapus Obrolan</span>
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div className="p-5 lg:p-6 min-h-[260px] max-h-[440px] overflow-y-auto flex flex-col gap-4 bg-white">
        {messages.length === 0 ? (
          <div className="my-auto flex flex-col gap-4 py-4">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-navy-900">
                Ada pertanyaan atau bagian strategi yang ingin dipertajam?
              </p>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Kirim pertanyaan bebas di bawah atau pilih salah satu pertanyaan cepat untuk langsung berdiskusi dengan konsultan pemasaran AI.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isSending}
                  onClick={() => void sendMessage(prompt)}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-navy-900 hover:border-emerald-400 hover:bg-emerald-50/50 transition-colors cursor-pointer text-left disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex flex-col gap-1 ${
                  isUser ? "items-end" : "items-start"
                }`}
              >
                <div className="flex items-center gap-2 text-[11px] text-slate-500 px-1">
                  <span className="font-medium text-navy-900">
                    {isUser ? "Anda" : "Asisten GrowthOps"}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{msg.timestamp}</span>
                </div>
                <div
                  className={`rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line max-w-3xl ${
                    isUser
                      ? "bg-navy-900 text-white"
                      : "bg-slate-50 border border-slate-200 text-slate-800"
                  }`}
                >
                  {msg.content}
                </div>
                {!isUser && (
                  <div className="px-1 pt-0.5">
                    <CopyButton
                      text={msg.content}
                      label="Salin Jawaban"
                      variant="subtle"
                      className="px-2 py-1 text-[11px]"
                    />
                  </div>
                )}
              </div>
            );
          })
        )}

        {isSending && (
          <div className="flex items-start gap-2.5 text-xs text-slate-600 pt-1">
            <Loader2
              className="h-4 w-4 text-emerald-600 animate-spin shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>Asisten GrowthOps sedang menyiapkan jawaban...</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 flex items-start gap-2 text-xs text-red-700"
          >
            <AlertCircle
              className="h-4 w-4 text-red-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{error}</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick suggestions row when conversation already started */}
      {messages.length > 0 && !isSending && (
        <div className="px-5 lg:px-6 pb-2.5 flex items-center gap-2 overflow-x-auto scroll-strip">
          {QUICK_PROMPTS.slice(0, 3).map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void sendMessage(prompt)}
              className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-200 hover:text-navy-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage();
        }}
        className="p-4 lg:px-6 border-t border-slate-200 bg-slate-50/50 flex items-end gap-3"
      >
        <label htmlFor="chat-ai-input" className="sr-only">
          Tulis pertanyaan untuk konsultan pemasaran AI
        </label>
        <textarea
          id="chat-ai-input"
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              void sendMessage();
            }
          }}
          placeholder="Tanyakan revisi copy, ide konten, strategi iklan, atau evaluasi budget... (Enter untuk kirim)"
          disabled={isSending}
          className="flex-1 min-h-[44px] max-h-32 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/15 resize-none leading-relaxed disabled:bg-slate-50"
        />
        <button
          type="submit"
          disabled={isSending || !input.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 h-[44px] text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40"
        >
          {isSending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          <span>Kirim</span>
        </button>
      </form>
    </section>
  );
}
