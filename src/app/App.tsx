import IphoneFrame from "../components/DeviceFrame/IphoneFrame";
import StatusBar from "../components/Header/StatusBar";
import AppHeader from "../components/Header/AppHeader";
import TypingIndicator from "../features/chat/components/TypingIndicator";
import ChatInput from "../features/chat/components/ChatInput";
import { useChat } from "../features/chat/hooks/useChat";
import { ChevronDown } from "lucide-react";
import { useRef, useState, useEffect } from "react";

function App() {
  const { messages, input, setInput, isTyping, sendMessage } = useChat();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  // Scroll to bottom whenever messages or typing indicator change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isTyping]);

  // Track user scroll position
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
    const atBottom = scrollHeight - scrollTop <= clientHeight + 10;
    setShowScrollBtn(!atBottom);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  };

  return (
    <IphoneFrame>
      <StatusBar />

      <div className="absolute top-14 bottom-6 left-0 right-0 flex flex-col">
        {/* Header */}
        <AppHeader />

        {/* Scrollable messages */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 flex flex-col overflow-y-auto bg-gray-50 p-4 space-y-3 snap-y snap-mandatory"
          style={{ paddingBottom: "1.5rem" }} // prevents messages from being hidden behind input
        >
          {messages.map((msg, i) => {
            const isUser = msg.sender === "user";
            return (
              <div
                key={i + msg.text}
                className={`flex ${isUser ? "justify-end" : "justify-start"} snap-end`}
              >
                <div
                  className={`fade-in px-4 py-2 text-sm rounded-2xl max-w-[80%] shadow whitespace-pre-line ${
                    isUser ? "bg-blue-500 text-white" : "bg-white text-gray-900 border"
                  }`}
                >
                  {msg.text}
                  {msg.timestamp && (
                    <div
                      className={`text-xs mt-1 ${
                        isUser ? "text-right text-blue-100" : "text-left text-gray-400"
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  )}

                  {msg.suggestions && (
                    <div className="mt-2 flex flex-col gap-2">
                      {msg.suggestions.map((s, j) => (
                        <div key={j + s} className="flex justify-end">
                          <button
                            onClick={() => sendMessage(s)}
                            className="px-4 py-2 text-sm rounded-2xl max-w-[80%] shadow bg-blue-500 text-white hover:bg-blue-600 active:scale-95 transition transform duration-150"
                          >
                            {s}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing indicator */}
          {isTyping && <TypingIndicator />}

          {/* Invisible div at bottom to scroll into */}
          <div ref={messagesEndRef} />
        </div>

        {/* Scroll-to-bottom button */}
        {showScrollBtn && (
          <button
            onClick={scrollToBottom}
            className="absolute bottom-20 right-5 p-3 bg-blue-500 rounded-full shadow-lg hover:bg-blue-600 text-white transition-opacity duration-200"
          >
            <ChevronDown size={20} />
          </button>
        )}

        {/* Chat input */}
        <ChatInput
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onSend={() => {
            sendMessage();
            scrollToBottom();
          }}
        />
      </div>
    </IphoneFrame>
  );
}

export default App;
