"use client";

import { useEffect, useRef, useState } from "react";
import { chapters, worksIn } from "@/lib/works";
import { Artwork } from "./Artwork";

type ChapterDef = (typeof chapters)[number];

/**
 * A chapter is a pinned room: you scroll down, the wall slides sideways.
 * On small screens or with reduced motion it becomes a native swipe strip.
 */
export function Chapter({ chapter }: { chapter: ChapterDef }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [height, setHeight] = useState<number | null>(null);
  const items = worksIn(chapter.id);

  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 760px) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const s = section.current;
    const t = track.current;
    if (!s || !t) return;
    if (!pinned) {
      t.style.transform = "";
      setHeight(null);
      return;
    }

    let distance = 0;
    const measure = () => {
      distance = Math.max(t.scrollWidth - window.innerWidth, 0);
      setHeight(distance + window.innerHeight);
    };
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = s.getBoundingClientRect().top;
      const p = Math.min(Math.max(-top / Math.max(distance, 1), 0), 1);
      t.style.transform = `translate3d(${-p * distance}px,0,0)`;
      s.style.setProperty("--progress", p.toFixed(4));
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));

    const ro = new ResizeObserver(() => {
      measure();
      update();
    });
    ro.observe(t);
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pinned]);

  return (
    <section
      ref={section}
      id={chapter.id}
      className={`chapter ${pinned ? "is-pinned" : "is-strip"}`}
      style={
        {
          "--accent": chapter.accent,
          height: pinned && height ? `${height}px` : undefined,
        } as React.CSSProperties
      }
    >
      <div className="chapter-sticky">
        <div className="chapter-track" ref={track}>
          <div className="chapter-intro">
            <span className="chapter-numeral" aria-hidden>
              {chapter.numeral}
            </span>
            <p className="eyebrow">
              Chapter {chapter.numeral} · {chapter.kicker}
            </p>
            <h2 className="chapter-title">{chapter.title}</h2>
            <p className="chapter-blurb">{chapter.blurb}</p>
            <p className="chapter-count">
              {String(items.length).padStart(2, "0")} works{" "}
              <span aria-hidden>→</span>
            </p>
          </div>

          {items.map((w, i) => (
            <Artwork
              key={w.slug}
              work={w}
              className={`chapter-art pos-${i % 3}`}
              sizes="(max-width: 760px) 80vw, 46vw"
              style={
                {
                  "--ratio": w.image.width / w.image.height,
                } as React.CSSProperties
              }
            />
          ))}

          <div className="chapter-outro" aria-hidden>
            <span>{chapter.numeral}</span>
          </div>
        </div>
        <div className="chapter-progress" aria-hidden>
          <i />
        </div>
      </div>
    </section>
  );
}
