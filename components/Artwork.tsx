"use client";

import Image from "next/image";
import type { Work } from "@/lib/works";
import { useViewer } from "./Viewer";

/** A clickable painting with a gallery wall label. */
export function Artwork({
  work,
  sizes,
  className = "",
  label = true,
  priority = false,
  style,
}: {
  work: Work;
  sizes: string;
  className?: string;
  label?: boolean;
  priority?: boolean;
  style?: React.CSSProperties;
}) {
  const { open } = useViewer();
  return (
    <figure className={`art ${className}`} style={style}>
      <button
        className="art-hit"
        onClick={() => open(work.slug)}
        data-cursor="View"
        aria-label={`View ${work.title}`}
      >
        <Image
          src={work.image}
          alt={`${work.title} by Hannah James`}
          placeholder="blur"
          sizes={sizes}
          priority={priority}
          className="art-img"
        />
      </button>
      {label && (
        <figcaption className="art-label">
          <span className="art-title">{work.title}</span>
          <span className="art-medium">{work.medium}</span>
        </figcaption>
      )}
    </figure>
  );
}
