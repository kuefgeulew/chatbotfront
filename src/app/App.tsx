import IphoneFrame from "../components/DeviceFrame/IphoneFrame";
import StatusBar from "../components/Header/StatusBar";
import AppHeader from "../components/Header/AppHeader";
import MessagesContainer from "../features/chat/components/MessagesContainer";
import TypingIndicator from "../features/chat/components/TypingIndicator";

function App() {
  return (
    <IphoneFrame>
      <StatusBar />

      <div className="absolute top-14 bottom-0 left-0 right-0 flex flex-col">
        <AppHeader />

        <MessagesContainer>
          <TypingIndicator />
        </MessagesContainer>

        <div className="h-20 bg-white border-t">
          {/* Input area will go here */}
        </div>
      </div>
    </IphoneFrame>

  );
}

export default App;
