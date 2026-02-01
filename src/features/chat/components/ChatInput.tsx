function ChatInput() {
  return (
    <div className="p-3 flex items-center gap-2 bg-white border-t shrink-0">
      <input
        className="flex-1 px-4 py-2 rounded-full border text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Type a message…"
        readOnly
      />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 text-sm"
        type="button"
      >
        ➤
      </button>
    </div>
  );
}

export default ChatInput;
