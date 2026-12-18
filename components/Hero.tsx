"use client";

import { useEffect, useRef } from "react";
import { works } from "@/lib/works";
import { Artwork } from "./Artwork";

const pick = (slug: string) => works.find((w) => w.slug === slug)!;

const floaters = [
  { work: pick("behind-the-curtain"), cls: "f1", depth: 26 },
  { work: pick("danfo-rush"), cls: "f2", depth: 14 },
  { work: pick("procession"), cls: "f3", depth: 34 },
  { work: pick("headwrap"), cls: "f4", depth: 10 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let mx = 0,
      my = 0,
      sy = 0;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
      el.style.setProperty("--sy", sy.toFixed(3));
    };
    const queue = () => (raf ||= requestAnimationFrame(apply));
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      queue();
    };
    const onScroll = () => {
      sy = Math.min(window.scrollY / window.innerHeight, 1.5);
      queue();
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className="hero" ref={ref} id="top">
      <div className="hero-floaters" aria-hidden={false}>
        {floaters.map(({ work, cls, depth }, i) => (
          <div
            key={work.slug}
            className={`floater ${cls}`}
            style={{ "--d": depth, "--i": i } as React.CSSProperties}
          >
            <Artwork work={work} sizes="(max-width: 700px) 40vw, 22vw" label={false} priority />
          </div>
        ))}
      </div>

      <h1 className="hero-name">
        <span className="line l1">
          <span className="word">Hannah</span>
        </span>
        <span className="line l2">
          <span className="word">James</span>
        </span>
      </h1>

      <div className="hero-meta">
        <p className="hero-role">
          <span className="dot" /> Visual artist &amp; painter
        </p>
        <p className="hero-lede">
          Oil, acrylic and palette knife. Paintings about herself, her
          environment and life&nbsp;— the people, streets and songs she knows.
        </p>
      </div>

      <a href="#statement" className="hero-scroll" aria-label="Scroll to statement">
        <span>Scroll</span>
        <i />
      </a>
    </header>
  );
}
