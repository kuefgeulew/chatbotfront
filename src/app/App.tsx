import IphoneFrame from "../components/DeviceFrame/IphoneFrame";
import StatusBar from "../components/Header/StatusBar";
import AppHeader from "../components/Header/AppHeader";
import MessagesContainer from "../features/chat/components/MessagesContainer";
import TypingIndicator from "../features/chat/components/TypingIndicator";
import ChatInput from "../features/chat/components/ChatInput";
import { useChat } from "../features/chat/hooks/useChat";

function App() {
  const { messages, input, setInput, isTyping, sendMessage } = useChat();

  return (
    <IphoneFrame>
      <StatusBar />

      <div className="absolute top-14 bottom-6 left-0 right-0 flex flex-col">
        {/* Header */}
        <AppHeader />

        {/* Scrollable messages */}
        <MessagesContainer>
          {messages.map((msg, i) => {
            const isUser = msg.sender === "user";
            return (
              <div
                key={i + msg.text}
                className={`flex ${isUser ? "justify-end" : "justify-start"} snap-end`}
              >
                <div
                  className={`fade-in px-4 py-2 text-sm rounded-2xl max-w-[80%] shadow whitespace-pre-line ${
                    isUser
                      ? "bg-blue-500 text-white"
                      : "bg-white text-gray-900 border"
                  }`}
                >
                  {msg.text}
                  {msg.timestamp && (
                    <div className={`text-xs mt-1 ${isUser ? "text-right text-blue-100" : "text-left text-gray-400"}`}>
                      {msg.timestamp}
                    </div>
                  )}

                  {msg.suggestions && (
                    <div className="mt-2 flex flex-col gap-2">
                      {msg.suggestions.map((s, j) => (
                        <div key={j + s} className="flex justify-end">
                          <button
                            onClick={() => sendMessage(s)}
                            className="px-4 py-2 text-sm rounded-2xl max-w-[80%] shadow bg-blue-500 text-white hover:bg-blue-600 transition"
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
        </MessagesContainer>

        {/* Chat input */}
        <ChatInput
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onSend={() => sendMessage()}
        />
      </div>
    </IphoneFrame>
  );
}

export default App;
