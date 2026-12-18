"use client";

import { useEffect, useRef } from "react";

const TEXT =
  "My art speaks about myself, my environment and life.";

/** Words ink themselves in as the statement scrolls through the viewport. */
export function Statement() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".sw"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.style.setProperty("--p", "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block's top hits 85% of the viewport, 1 when it reaches 30%
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (vh * 0.55 + r.height * 0.5), 0), 1);
      const n = words.length;
      words.forEach((w, i) => {
        const local = Math.min(Math.max(p * n - i, 0), 1);
        w.style.setProperty("--p", local.toFixed(3));
      });
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const words = TEXT.split(" ");
  const keys: Record<string, string> = {
    "myself,": "var(--blue)",
    environment: "#b07a08",
    "life.": "var(--rust)",
  };

  return (
    <section className="statement" id="statement">
      <p className="eyebrow">Artist statement</p>
      <div className="statement-text" ref={ref}>
        <span className="quote-mark" aria-hidden>
          “
        </span>
        <p aria-label={TEXT}>
          {words.map((w, i) => (
            <span
              key={i}
              className={`sw ${keys[w] ? "key" : ""}`}
              style={keys[w] ? ({ "--k": keys[w] } as React.CSSProperties) : undefined}
              aria-hidden
            >
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
      <div className="statement-foot">
        <p>
          Three threads run through every canvas. The first is the self: women
          painted in rooms and doorways, thinking. The second is the
          environment: yellow buses, pepper basins, empty lots. The third is
          life lived together, in choirs, processions and dances.
        </p>
        <p className="faith">
          <em>“Learning of Christ is mandatory for growth.”</em>
        </p>
      </div>
    </section>
  );
}
