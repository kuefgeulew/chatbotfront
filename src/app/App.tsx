import IphoneFrame from "../components/DeviceFrame/IphoneFrame";
import StatusBar from "../components/Header/StatusBar";
import AppHeader from "../components/Header/AppHeader";

function App() {
  return (
    <IphoneFrame>
      {/* Status Bar */}
      <StatusBar />

      {/* App Header */}
      <div className="absolute top-14 left-0 right-0">
        <AppHeader />
      </div>

      {/* Future content will go here */}
    </IphoneFrame>
  );
}

export default App;
