"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#myself", label: "Myself", n: "I" },
  { href: "#environment", label: "Environment", n: "II" },
  { href: "#life", label: "Life", n: "III" },
  { href: "#studies", label: "Studies", n: "IV" },
  { href: "#exhibitions", label: "Exhibitions", n: "V" },
];

/** Fixed nav, scroll progress, a custom cursor and reveal-on-scroll. */
export function Chrome() {
  const bar = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(false);

  // progress bar + nav contrast
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("--p", String(window.scrollY / Math.max(max, 1)));
      const dark = Array.from(document.querySelectorAll("[data-dark]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 32 && r.bottom >= 32;
      });
      setDark(dark);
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

  // reveal-on-scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // cursor
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = dot.current;
    if (!el) return;
    document.documentElement.classList.add("has-cursor");
    let x = -100,
      y = -100,
      cx = -100,
      cy = -100,
      raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      const link = (e.target as HTMLElement).closest("a, button");
      el.dataset.label = t?.dataset.cursor ?? "";
      el.classList.toggle("is-view", !!t);
      el.classList.toggle("is-link", !t && !!link);
    };
    const onLeave = () => {
      x = y = -100;
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div className="progress" ref={bar} aria-hidden />
      <nav className={`nav ${dark ? "on-dark" : ""} ${menu ? "open" : ""}`} aria-label="Main">
        <a href="#top" className="nav-mark" onClick={() => setMenu(false)}>
          Hannah <em>James</em>
        </a>
        <button
          className="nav-toggle"
          aria-expanded={menu}
          aria-controls="nav-links"
          onClick={() => setMenu((m) => !m)}
        >
          {menu ? "Close" : "Menu"}
        </button>
        <ul id="nav-links" className="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setMenu(false)}>
                <sup>{l.n}</sup>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact" className="nav-cta" onClick={() => setMenu(false)}>
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <div className="cursor" ref={dot} aria-hidden />
    </>
  );
}
