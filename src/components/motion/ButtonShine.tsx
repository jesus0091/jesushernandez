"use client";

import { useEffect } from "react";

// A button that comes back into view glints again, but not more often than this.
const COOLDOWN_MS = 8000;

/**
 * Lights the orange glint of every .btn-shine button (globals.css) when it
 * comes into view, so each one glints as soon as it is seen and then every
 * 15s, instead of on a clock shared by the whole page.
 */
export default function ButtonShine() {
  useEffect(() => {
    const lastLit = new WeakMap<Element, number>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const now = performance.now();
          if (now - (lastLit.get(el) ?? -Infinity) < COOLDOWN_MS) continue;
          lastLit.set(el, now);
          // Restart the animation from the glint.
          el.classList.remove("is-lit");
          void el.offsetWidth;
          el.classList.add("is-lit");
        }
      },
      { threshold: 0.6 }
    );

    const watched = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll(".btn-shine").forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };
    scan();

    // Pages and dialogs add buttons after the first scan.
    let queued = 0;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(queued);
    };
  }, []);

  return null;
}
