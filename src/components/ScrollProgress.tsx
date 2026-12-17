
"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      setProgress(percentage);
      setVisible(scrollTop > window.innerHeight * 0.7);
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed bottom-7 right-7 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#101010] shadow-lg transition-all duration-300 hover:scale-110"
      style={{
        border: "1px solid rgba(198,161,91,0.25)",
        background: `conic-gradient(#C6A15B ${progress}%, rgba(198,161,91,0.12) ${progress}%)`,
      }}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#101010]">
        <ArrowUp size={17} className="text-[#C6A15B]" />
      </span>
    </button>
  );
}
