import { useState } from "react";
import { askBot } from "../services/chat.service";
import type { ChatApiResponse } from "../services/chat.service";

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

  const sendMessage = async (text?: string) => {
    const message = text ?? input;
    if (!message.trim()) return;

    addUserMessage(message);
    setInput("");
    setIsTyping(true);

    try {
      const data: ChatApiResponse = await askBot(message);
      setIsTyping(false);

      if (data.answer) {
        addBotMessage(data.answer);
      } else if (data.suggestions && data.suggestions.length > 0) {
        addBotMessage("❓ Sorry, I couldn't find an exact match. Did you mean:", data.suggestions);
      } else {
        addBotMessage("⚠️ Unexpected server response.");
      }
    } catch (err) {
      setIsTyping(false);
      addBotMessage("⚠️ Error: Couldn't connect to server.");
    }
  };

  return { messages, input, setInput, isTyping, sendMessage };
}
