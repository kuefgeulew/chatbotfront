import { useRef, useEffect } from "react";
import type { ReactNode } from "react";

interface MessagesContainerProps {
  children?: ReactNode;
  isTyping?: boolean;
}

export default function MessagesContainer({ children, isTyping }: MessagesContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when children or typing indicator changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [children, isTyping]);

  return (
    <div
      ref={containerRef}
      className="flex-1 p-4 space-y-3 overflow-y-auto bg-gray-50 snap-y snap-mandatory"
      style={{ paddingBottom: "1.5rem" }} // prevent messages from being hidden behind input
    >
      {children}
      <div ref={messagesEndRef} />
    </div>
  );
}
