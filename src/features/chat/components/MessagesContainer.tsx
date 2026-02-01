import type { ReactNode } from "react";

interface MessagesContainerProps {
  children?: ReactNode; // for future messages
}

function MessagesContainer({ children }: MessagesContainerProps) {
  return (
    <div
      className="flex-1 p-4 space-y-3 overflow-y-auto bg-gray-50 snap-y snap-mandatory"
      // scroll handling and logic will be added later
    >
      {children}
    </div>
  );
}

export default MessagesContainer;
