import IphoneFrame from "../components/DeviceFrame/IphoneFrame";
import StatusBar from "../components/Header/StatusBar";
import AppHeader from "../components/Header/AppHeader";
import MessagesContainer from "../features/chat/components/MessagesContainer";
import TypingIndicator from "../features/chat/components/TypingIndicator";
import ChatInput from "../features/chat/components/ChatInput";

function App() {
  return (
    <IphoneFrame>
      <StatusBar />

      <div className="absolute top-14 bottom-6 left-0 right-0 flex flex-col">
        {/* Header */}
        <AppHeader />

        {/* Scrollable messages */}
        <MessagesContainer>
          {/* Typing indicator */}
          <TypingIndicator />
        </MessagesContainer>

        {/* Chat input */}
        <ChatInput />
      </div>
    </IphoneFrame>
  );
}

export default App;
