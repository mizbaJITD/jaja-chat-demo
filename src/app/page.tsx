"use client";

import { useState, useEffect, useRef } from "react";

type Message = {
  role: "assistant" | "user";
  text: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! 👋 Welcome to Ja-Ja. How can I help you today?",
    },
  ]);

  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  function sendMessage(e: React.FormEvent) {
    e.preventDefault();

    const answer = input.trim();

    if (!answer) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: answer },
    ]);

    setInput("");
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md h-[650px] bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden">

        <header className="bg-green-700 text-white p-5">
          <h1 className="text-xl font-bold">
            Ja-Ja Assistant
          </h1>

          <p className="text-sm text-green-100">
            How can we help you today?
          </p>

          <div className="flex items-center gap-2 mt-3 text-sm">
            <span className="w-2 h-2 bg-green-300 rounded-full"></span>
            Online
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${
                  message.role === "user"
                    ? "bg-green-700 text-white rounded-br-none"
                    : "bg-white text-gray-800 shadow-sm rounded-bl-none"
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}

          <div ref={messagesEndRef} />

        </section>

        <form
          onSubmit={sendMessage}
          className="p-4 border-t flex gap-2 bg-white"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 min-w-0 border rounded-full px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-600"
          />

          <button
            type="submit"
            className="bg-green-700 text-white px-5 rounded-full hover:bg-green-800"
          >
            Send
          </button>
        </form>

        <footer className="text-center text-xs text-gray-400 py-2">
          Powered by Ja-Ja
        </footer>

      </div>
    </main>
  );
}