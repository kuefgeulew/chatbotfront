export default function TypingIndicator() {
  return (
    <div className="flex justify-start snap-end">
      <div className="px-4 py-2 rounded-2xl bg-white text-gray-700 border shadow flex items-center gap-1 animate-fadeInUp">
        <span className="w-2 h-2 rounded-full bg-gray-500 animate-bounce delay-0"></span>
        <span className="w-2 h-2 rounded-full bg-gray-500 animate-bounce delay-150"></span>
        <span className="w-2 h-2 rounded-full bg-gray-500 animate-bounce delay-300"></span>
      </div>
    </div>
  );
}
