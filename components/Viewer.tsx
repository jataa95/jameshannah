"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { works } from "@/lib/works";

type Ctx = { open: (slug: string) => void };
const ViewerContext = createContext<Ctx>({ open: () => {} });
export const useViewer = () => useContext(ViewerContext);

export function ViewerProvider({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((slug: string) => {
    const i = works.findIndex((w) => w.slug === slug);
    if (i < 0) return;
    lastFocus.current = document.activeElement as HTMLElement;
    setIndex(i);
  }, []);

  const close = useCallback(() => {
    setIndex(null);
    lastFocus.current?.focus();
  }, []);

  const step = useCallback(
    (d: number) =>
      setIndex((i) => (i === null ? i : (i + d + works.length) % works.length)),
    [],
  );

  useEffect(() => {
    if (index === null) return;
    document.documentElement.classList.add("is-locked");
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("is-locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  // Swipe on touch screens
  const touchX = useRef<number | null>(null);

  const work = index === null ? null : works[index];

  return (
    <ViewerContext.Provider value={{ open }}>
      {children}
      {work && index !== null && (
        <div
          className="viewer"
          role="dialog"
          aria-modal="true"
          aria-label={work.title}
          style={{ "--tone": work.tone } as React.CSSProperties}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="viewer-bar">
            <span className="viewer-count">
              {String(index + 1).padStart(2, "0")} <i>/</i>{" "}
              {String(works.length).padStart(2, "0")}
            </span>
            <button ref={closeRef} className="viewer-close" onClick={close}>
              Close <span aria-hidden>✕</span>
            </button>
          </div>

          <div className="viewer-stage" key={work.slug}>
            <div className="viewer-frame">
              <Image
                src={work.image}
                alt={`${work.title} by Hannah James`}
                placeholder="blur"
                sizes="(max-width: 900px) 92vw, 60vw"
                className="viewer-img"
                priority
              />
            </div>
            <aside className="viewer-label">
              <p className="eyebrow">{chapterName(work.chapter)}</p>
              <h2>{work.title}</h2>
              <p className="viewer-medium">{work.medium}</p>
              <p className="viewer-note">{work.note}</p>
              <a className="viewer-enquire" href={INSTAGRAM_DM} target="_blank" rel="noreferrer">
                Enquire about this work →
              </a>
            </aside>
          </div>

          <div className="viewer-nav">
            <button onClick={() => step(-1)} aria-label="Previous work">
              ← Prev
            </button>
            <button onClick={() => step(1)} aria-label="Next work">
              Next →
            </button>
          </div>
        </div>
      )}
    </ViewerContext.Provider>
  );
}

const INSTAGRAM_DM = "https://ig.me/m/__jameshannah";

function chapterName(c: string) {
  return (
    {
      myself: "I — Myself",
      environment: "II — My Environment",
      life: "III — & Life",
      studies: "Studies",
    } as Record<string, string>
  )[c];
}
