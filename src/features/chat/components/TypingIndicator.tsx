function TypingIndicator() {
  return (
    <div className="flex justify-start snap-end">
      <div className="fade-in px-3 py-2 rounded-2xl bg-white text-gray-700 border shadow flex items-center">
        <span className="dot dot-1" />
        <span className="dot dot-2" />
        <span className="dot dot-3" />
      </div>
    </div>
  );
}

export default TypingIndicator;
