import { useState } from "react";

export interface ChatMessage {
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  suggestions?: string[];
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "👋 Hello! I am a digital assistant for BRAC Bank PLC. How can I assist you today?",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (text?: string) => {
    const message = text ?? input;

    if (typeof message !== "string" || !message.trim()) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    const userMsg: ChatMessage = { sender: "user", text: message, timestamp: now };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("http://localhost:5000/api/v1/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: message }),
      });

      const data = await res.json();
      setIsTyping(false);

      if (data.answer) {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: data.answer, timestamp: now },
        ]);
      } else if (data.suggestions && data.suggestions.length > 0) {
        const suggestionMsg: ChatMessage = {
          sender: "bot",
          text: "❓ Sorry, I couldn't find an exact match. Did you mean:",
          suggestions: data.suggestions,
          timestamp: now,
        };
        setMessages((prev) => [...prev, suggestionMsg]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "⚠️ Unexpected server response.", timestamp: now },
        ]);
      }
    } catch (err) {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Error: Couldn't connect to server.", timestamp: now },
      ]);
    }
  };

  return {
    messages,
    input,
    setInput,
    isTyping,
    sendMessage,
  };
}
