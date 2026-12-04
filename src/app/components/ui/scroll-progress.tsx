"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      const current = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

      setProgress(current);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      className="fixed left-0 top-0 z-[110] h-[2px] w-full pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left bg-primary transition-transform duration-100"
        style={{ transform: `scaleX(${progress / 100})` }}
      />
    </div>
  );
}
