import { useState, useEffect } from "react";

function StatusBar() {
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })
  );

  // Update every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })
      );
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute top-3 left-0 w-full px-5 flex justify-between items-center text-[12px] text-black font-semibold z-30">
      <span>{currentTime}</span>
      <div className="flex items-center gap-2 text-xs">
        <span>📶</span>
        <span>📡</span>
        <span>🔋</span>
      </div>
    </div>
  );
}

export default StatusBar;
