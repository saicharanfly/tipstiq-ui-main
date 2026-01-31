"use client";

import { useEffect } from "react";

const OFFSET = 30; // tolerance for padding
const LOCK_TIME = 700;

export default function useSnapScroll() {
  useEffect(() => {
    // ✅ Disable on mobile & touch devices
    const isTouch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    if (isTouch || window.innerWidth < 1024) return;

    let locked = false;

    const onWheel = (e: WheelEvent) => {
      if (locked) return;

      const sections = Array.from(
        document.querySelectorAll("section")
      ) as HTMLElement[];

      if (!sections.length) return;

      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const direction = e.deltaY > 0 ? "down" : "up";

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const bottom = top + height;

        const atTop = Math.abs(scrollY - top) < OFFSET;
        const atBottom =
          Math.abs(scrollY + vh - bottom) < OFFSET;

        // ⬇️ Go to next section ONLY at bottom
        if (direction === "down" && atBottom) {
          const next = sections[i + 1];
          if (!next) return;

          locked = true;
          window.scrollTo({
            top: next.offsetTop,
            behavior: "smooth",
          });

          setTimeout(() => (locked = false), LOCK_TIME);
          return;
        }

        // ⬆️ Go to previous section ONLY at top
        if (direction === "up" && atTop) {
          const prev = sections[i - 1];
          if (!prev) return;

          locked = true;
          window.scrollTo({
            top: prev.offsetTop,
            behavior: "smooth",
          });

          setTimeout(() => (locked = false), LOCK_TIME);
          return;
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
    };
  }, []);
}
