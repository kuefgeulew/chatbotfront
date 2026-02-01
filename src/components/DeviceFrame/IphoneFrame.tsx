import type { ReactNode } from "react";

interface IphoneFrameProps {
  children?: ReactNode;
}

function IphoneFrame({ children }: IphoneFrameProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="relative w-[390px] h-[844px] bg-black rounded-[3rem] shadow-2xl border-[8px] border-neutral-800 overflow-hidden">
        {/* Side buttons */}
        <div className="absolute left-[-10px] top-28 w-2 h-12 bg-gray-400 rounded-full" />
        <div className="absolute left-[-10px] top-52 w-2 h-10 bg-gray-400 rounded-full" />
        <div className="absolute left-[-10px] top-[18rem] w-2 h-10 bg-gray-400 rounded-full" />
        <div className="absolute right-[-10px] top-40 w-2 h-20 bg-gray-400 rounded-full" />

        {/* Status bar background */}
        <div className="absolute top-0 left-0 w-full h-14 bg-white z-10" />

        {/* Dynamic island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-44 h-10 bg-black rounded-full z-20" />

        {/* App content */}
        <div className="absolute top-0 left-0 w-full h-full">
          {children}
        </div>

        {/* Home bar */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-28 h-1.5 bg-gray-300 rounded-full" />
      </div>
    </div>
  );
}

export default IphoneFrame;
