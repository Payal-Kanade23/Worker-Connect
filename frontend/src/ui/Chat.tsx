import { useCallback, useEffect, useRef, useState } from "react";
import axios from "axios";
import robot from "../assets/robot-head-with-speech-bubble-blue-circle-white-background-chat-bot-logo-design-concept_418020-500.avif"

import {
  AlertCircle,
  Bot,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from "lucide-react";

// Replace with your existing authentication context.
import { useAuth } from "../context/authContext";
import API from "../api";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
};

type ChatResponse = {
  success:boolean,
  message:string,
  response:string
  
};

const API_URL = "http://127.0.0.1:5000/api";
const MAX_LENGTH = 1000;


const WELCOME: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi! I'm the WorkerConnect assistant. I can help with your bookings, your profile and available workers.",
  createdAt: Date.now(),
};

const QUICK_REPLIES: Record<string, string[]> = {
  worker: ["Show my bookings", "List my customers", "Show my profile"],
  customer: ["Show my bookings", "Available workers", "Show my profile"],
};

// Adapt this to however your app stores its session token.
// If you authenticate with httpOnly cookies, return null and rely on withCredentials.


function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Chat() {
  const { user } = useAuth();
  const storageKey = user?.id ? `weeconnect-chat:${user.id}` : null;

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [failedText, setFailedText] = useState<string | null>(null);
  const [unread, setUnread] = useState(0);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const openRef = useRef(open);

  openRef.current = open;

  // Restore the conversation for this user for the current browser session.
  useEffect(() => {
    if (!storageKey) return;
    try {
      const saved = sessionStorage.getItem(storageKey);
      setMessages(saved ? (JSON.parse(saved) as ChatMessage[]) : [WELCOME]);
    } catch {
      setMessages([WELCOME]);
    }
  }, [storageKey]);

  // Persist the conversation.
  useEffect(() => {
    if (!storageKey) return;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(messages));
    } catch {
      /* storage unavailable, ignore */
    }
  }, [messages, storageKey]);

  // Cancel any in-flight request on unmount.
  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    if (open) {
      setUnread(0);
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const request = useCallback(
    async (text: string, history: ChatMessage[]) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      setError("");
      setFailedText(null);

      try {
      
        // user_id and role are intentionally NOT sent.
        // The backend must derive them from the verified session/token.
        const response = await API.post<ChatResponse>(
          `/api/chat`,
          {
            message: text,
           },
         
        );
        console.log(response)

        setMessages((previous) => [
          ...previous,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            content: response.data.response,
            createdAt: Date.now(),
          },
        ]);

        if (!openRef.current) setUnread((count) => count + 1);
      } catch (err) {
        if (axios.isCancel(err)) return;

        setFailedText(text);
        if (axios.isAxiosError(err)) {
          if (err.response?.status === 401) {
            setError("Your session has expired. Please log in again.");
          } else if (err.code === "ECONNABORTED") {
            setError("The request took too long. Please try again.");
          } else if (!err.response) {
            setError("Network error. Check your connection and try again.");
          } else {
            setError(
              err.response.data?.detail ||
                "Something went wrong. Please try again."
            );
          }
        } else {
          setError("Something went wrong. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    },
    []
  );

  function send(text?: string) {
    const message = (text ?? input).trim();
    if (!message || loading || !user?.id) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message.slice(0, MAX_LENGTH),
      createdAt: Date.now(),
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    if (inputRef.current) inputRef.current.style.height = "auto";
    void request(userMessage.content, messages);
  }

  function retry() {
    if (!failedText || loading) return;
    // The user's message is already in the list, so only resend the request.
    void request(
      failedText,
      messages.slice(0, -1) // exclude the pending user message from history
    );
  }

  function resetConversation() {
    abortRef.current?.abort();
    setMessages([WELCOME]);
    setInput("");
    setError("");
    setFailedText(null);
    setLoading(false);
    inputRef.current?.focus();
  }

  // Only render for logged-in users.
  if (!user?.id) return null;

  const quickReplies = QUICK_REPLIES[user?.role!] ?? [];
  const showQuickReplies = messages.length === 1 && quickReplies.length > 0;

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label="WorkerConnect assistant"
          className="fixed inset-x-3 bottom-24 z-50 flex h-[min(600px,calc(100vh-8rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:inset-x-auto sm:right-6 sm:w-[380px]"
        >
          {/* Header */}
          <header className="flex items-center gap-3 bg-teal-600 px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
              <Bot size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                weeConnect Support
              </p>
              <p className="flex items-center gap-1.5 text-xs text-blue-100">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                Online
              </p>
            </div>
            <button
              type="button"
              onClick={resetConversation}
              aria-label="Start a new conversation"
              title="New conversation"
              className="rounded-lg p-2 text-blue-100 transition hover:bg-white/15 hover:text-white"
            >
              <RotateCcw size={17} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-2 text-blue-100 transition hover:bg-white/15 hover:text-white"
            >
              <X size={19} />
            </button>
          </header>

          {/* Messages */}
          <div
            className="flex-1 space-y-4 overflow-y-auto bg-slate-50 px-4 py-4"
            role="log"
            aria-live="polite"
          >
            {messages.map((message) => {
              const isUser = message.role === "user";
              return (
                <div
                  key={message.id}
                  className={`flex items-end gap-2 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-teal-600">
                      <Bot size={15} />
                    </span>
                  )}
                  <div className={`max-w-[80%] ${isUser ? "text-right" : ""}`}>
                    <div
                      className={`whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-left text-sm leading-6 ${
                        isUser
                          ? "rounded-br-md bg-teal-600 text-white"
                          : "rounded-bl-md border border-slate-200 bg-white text-slate-800"
                      }`}
                    >
                      {message.content}
                    </div>
                    <span className="mt-1 block px-1 text-[11px] text-slate-400">
                      {formatTime(message.createdAt)}
                    </span>
                  </div>
                </div>
              );
            })}

            {showQuickReplies && (
              <div className="flex flex-wrap gap-2 pl-9">
                {quickReplies.map((reply:any) => (
                  <button
                    key={reply}
                    type="button"
                    disabled={loading}
                    onClick={() => send(reply)}
                    className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-medium text-teal-700 transition hover:bg-blue-50 disabled:opacity-50"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex items-end gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-teal-600">
                  <Bot size={15} />
                </span>
                <div
                  className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3"
                  aria-label="Assistant is typing"
                >
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400" />
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
              >
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                <span className="flex-1">{error}</span>
                {failedText && (
                  <button
                    type="button"
                    onClick={retry}
                    className="font-semibold underline"
                  >
                    Retry
                  </button>
                )}
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Composer */}
          <div className="border-t border-slate-200 bg-white p-3">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                send();
              }}
              className="flex items-end gap-2"
            >
              <textarea
                ref={inputRef}
                value={input}
                rows={1}
                maxLength={MAX_LENGTH}
                disabled={loading}
                placeholder="Type your message..."
                aria-label="Message"
                onChange={(event) => setInput(event.target.value)}
                onInput={(event) => {
                  const el = event.currentTarget;
                  el.style.height = "auto";
                  el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
                }}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey &&
                    !event.nativeEvent.isComposing
                  ) {
                    event.preventDefault();
                    send();
                  }
                }}
                className="max-h-28 min-h-10 flex-1 resize-none rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                <Send size={17} />
              </button>
            </form>
            <p className="mt-2 text-center text-[11px] text-slate-400">
              AI can make mistakes. Please verify important booking details.
            </p>
          </div>
        </section>
      )}

      {/* Launcher */}
      <button
  type="button"
  onClick={() => setOpen((value) => !value)}
  aria-label={open ? "Close chat" : "Open chat"}
  aria-expanded={open}
  className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-teal-600 text-white shadow-lg transition hover:scale-105 hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-200"
>
  {open ? (
    <X size={24} strokeWidth={2} />
  ) : (
    <img
      src={robot}
      alt="Chatbot"
      className="h-full w-full object-cover"
    />
  )}

  {!open && unread > 0 && (
    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-semibold">
      {unread}
    </span>
  )}
</button>
    </>
  );
}
