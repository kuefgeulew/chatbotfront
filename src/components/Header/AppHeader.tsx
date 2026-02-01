function AppHeader() {
  return (
    <div className="bg-blue-500 text-white flex items-center justify-center gap-2 py-3 font-semibold shadow shrink-0">
      <img
        src="/logo_icon.png"
        alt="BBL Logo"
        className="w-6 h-6 rounded"
      />
      <span>BBL Chatbot</span>
    </div>
  );
}

export default AppHeader;
