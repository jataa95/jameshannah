import { Artwork } from "@/components/Artwork";
import { Chapter } from "@/components/Chapter";
import { Chrome } from "@/components/Chrome";
import { Hero } from "@/components/Hero";
import { Statement } from "@/components/Statement";
import { ViewerProvider } from "@/components/Viewer";
import { chapters, exhibitions, INSTAGRAM, worksIn } from "@/lib/works";

const ribbon = [
  "Oil on canvas",
  "Palette knife",
  "Portraits",
  "Street life",
  "Worship",
  "Studies",
  "Acrylic",
  "Commissions open",
];

export default function Home() {
  const studies = worksIn("studies");

  return (
    <ViewerProvider>
      <Chrome />
      <Hero />

      <div className="ribbon" aria-hidden>
        <div className="ribbon-track">
          {[0, 1].map((k) => (
            <span key={k}>
              {ribbon.map((r) => (
                <span key={r}>
                  {r} <b>✺</b>{" "}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <main>
        <Statement />

        {chapters.map((c) => (
          <Chapter key={c.id} chapter={c} />
        ))}

        <section className="studies" id="studies" data-dark>
          <div className="studies-head" data-reveal>
            <p className="eyebrow">IV · Studies</p>
            <h2>
              Before the <em>colour</em>
            </h2>
            <p>
              Every painting starts as tone alone. These oil-wash studies, in
              umber, sienna and grey, are the drawing underneath: weight,
              light and structure, worked out before a single bright note is
              added.
            </p>
          </div>
          <div className="studies-row">
            {studies.map((w, i) => (
              <div key={w.slug} className={`study s${i}`} data-reveal>
                <span className="study-n">0{i + 1}</span>
                <Artwork work={w} sizes="(max-width: 760px) 90vw, 34vw" />
              </div>
            ))}
          </div>
        </section>

        <section className="shows" id="exhibitions">
          <div className="shows-head" data-reveal>
            <p className="eyebrow">V · Exhibitions</p>
            <h2>
              On the <em>wall</em>
            </h2>
          </div>
          <ol className="shows-list">
            {exhibitions.map((e, i) => (
              <li key={e.title} data-reveal>
                <span className="shows-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="shows-title">{e.title}</span>
                <span className="shows-note">{e.note}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact" id="contact" data-dark>
          <p className="eyebrow">Commissions · Acquisitions · Collaborations</p>
          <a className="contact-big" href={INSTAGRAM} target="_blank" rel="noreferrer">
            <span>Let’s make</span>
            <span>
              something <em>true.</em>
            </span>
          </a>
          <div className="contact-row">
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="pill">
              Instagram · @__jameshannah
            </a>
            <a href="https://ig.me/m/__jameshannah" target="_blank" rel="noreferrer" className="pill ghost">
              Send a message →
            </a>
          </div>
        </section>
      </main>

      <footer className="footer" data-dark>
        <span>© {new Date().getFullYear()} Hannah James</span>
        <span>All works © the artist</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </ViewerProvider>
  );
}
