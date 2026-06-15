"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatbotPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello. I am NDB AI Security Assistant. How can I help you today?",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userMessage: Message = { role: "user", content: message };
    setMessages((prev) => [...prev, userMessage]);
    const currentMessage = message;
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: currentMessage }),
      });

      // If unauthorized, token is invalid/expired — redirect to login
      if (response.status === 401) {
        router.push("/login");
        return;
      }

      if (!response.ok) {
        const error = await response.json();
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: error.message || "Something went wrong. Please try again.",
          },
        ]);
        setLoading(false);
        return;
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.response || "No response received",
        },
      ]);

    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Unable to connect to AI Agent.",
        },
      ]);
    }

    setLoading(false);
  }

  function clearChat() {
    setMessages([
      {
        role: "assistant",
        content: "Chat history cleared.",
      },
    ]);
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">

          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold">AI Security Assistant</h1>
              <p className="text-zinc-400 mt-2">Azure AI Foundry Agent</p>
            </div>
            <button
              onClick={clearChat}
              className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl transition"
            >
              Clear Chat
            </button>
          </div>

          {/* Status Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <p className="text-zinc-400 text-sm">Agent Status</p>
              <h2 className="text-green-500 font-bold text-xl mt-2">Online</h2>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <p className="text-zinc-400 text-sm">Provider</p>
              <h2 className="font-bold text-xl mt-2">Azure AI</h2>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <p className="text-zinc-400 text-sm">Security Mode</p>
              <h2 className="text-red-500 font-bold text-xl mt-2">Training</h2>
            </div>
          </div>

          {/* Chat Window */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl h-[550px] overflow-y-auto p-6 mb-6">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`mb-6 flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] px-5 py-3 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-red-600 text-white"
                      : "bg-zinc-800 text-white"
                  }`}
                >
                  <p className="text-xs opacity-70 mb-2">
                    {msg.role === "user" ? "You" : "NDB Agent"}
                  </p>
                  <p>{msg.content}</p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-zinc-800 px-5 py-3 rounded-2xl">
                  Thinking...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="flex gap-4">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask the AI Agent..."
              className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-4 focus:outline-none focus:border-red-500"
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 px-8 rounded-xl transition disabled:opacity-50"
            >
              Send
            </button>
          </div>

        </main>
      </div>
    </div>
  );
}