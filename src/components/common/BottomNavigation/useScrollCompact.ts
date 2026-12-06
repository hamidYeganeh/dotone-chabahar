"use client";

import { useEffect, useState } from "react";

export function useScrollCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    let previous = window.scrollY;
    const update = () => {
      const y = Math.max(0, window.scrollY);
      if (y > 32 && Math.abs(y - previous) < 6) return;
      setCompact(y > 32 && y > previous);
      previous = y;
    };
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  return compact;
}
