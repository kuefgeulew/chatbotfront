import { useRef, useEffect } from "react";
import type { ReactNode } from "react";

interface MessagesContainerProps {
  children?: ReactNode;
}

function MessagesContainer({ children }: MessagesContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when children change
  useEffect(() => {
    containerRef.current?.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [children]);

  return (
    <div
      ref={containerRef}
      className="flex-1 p-4 space-y-3 overflow-y-auto bg-gray-50 snap-y snap-mandatory"
      style={{ paddingBottom: "1.5rem" }} // prevents messages from being hidden behind input
    >
      {children}
    </div>
  );
}

export default MessagesContainer;
