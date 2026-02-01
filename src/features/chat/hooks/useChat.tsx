import { useState } from "react";

export interface Message {
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  suggestions?: string[];
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "👋 Hello! I am a digital assistant for BRAC Bank PLC. How can I assist you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const addUserMessage = (text: string) => {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
    const userMsg: Message = { sender: "user", text, timestamp: now };
    setMessages(prev => [...prev, userMsg]);
  };

  const addBotMessage = (text: string, suggestions?: string[]) => {
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
    const botMsg: Message = { sender: "bot", text, timestamp: now, suggestions };
    setMessages(prev => [...prev, botMsg]);
  };

  const sendMessage = (text?: string) => {
    const message = text ?? input;
    if (!message.trim()) return;

    addUserMessage(message);
    setInput("");
    setIsTyping(true);

    // Placeholder for backend logic
    setTimeout(() => {
      setIsTyping(false);
      // For now, static bot response
      addBotMessage("⚠️ This is a placeholder response.");
    }, 800);
  };

  return { messages, input, setInput, isTyping, sendMessage };
}
