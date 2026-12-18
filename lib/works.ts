import type { StaticImageData } from "next/image";

import behindTheCurtain from "../public/works/behind-the-curtain.jpg";
import blueRepose from "../public/works/blue-repose.jpg";
import choirInBlue from "../public/works/choir-in-blue.jpg";
import danfoRush from "../public/works/danfo-rush.jpg";
import headwrap from "../public/works/headwrap.jpg";
import highlife from "../public/works/highlife.jpg";
import manyFaces from "../public/works/many-faces.jpg";
import marketHour from "../public/works/market-hour.jpg";
import openField from "../public/works/open-field.jpg";
import portraitInSienna from "../public/works/portrait-in-sienna.jpg";
import procession from "../public/works/procession.jpg";
import reverie from "../public/works/reverie.jpg";
import seatedFigure from "../public/works/seated-figure.jpg";
import streetStudy from "../public/works/street-study.jpg";

/**
 * All of Hannah's work lives here. Titles and notes are working titles:
 * edit them freely, the whole site reads from this file.
 */

export type ChapterId = "myself" | "environment" | "life" | "studies";

export type Work = {
  slug: string;
  title: string;
  medium: string;
  note: string;
  chapter: ChapterId;
  image: StaticImageData;
  /** Deep colour pulled from the painting, used behind it in the viewer. */
  tone: string;
};

export const works: Work[] = [
  {
    slug: "behind-the-curtain",
    title: "Behind the Curtain",
    medium: "Oil on canvas, palette knife",
    note: "A single eye holds the room. Thick, knifed blues press in from both sides while she decides how much of herself to show.",
    chapter: "myself",
    image: behindTheCurtain,
    tone: "#0d2f4a",
  },
  {
    slug: "reverie",
    title: "Reverie",
    medium: "Oil on canvas, impasto",
    note: "An afternoon folded into a book. The burnt-orange curtain is all heat; the figure is all stillness.",
    chapter: "myself",
    image: reverie,
    tone: "#2a1710",
  },
  {
    slug: "blue-repose",
    title: "Blue Repose",
    medium: "Acrylic on canvas",
    note: "Flattened, graphic and sure of herself: a figure rendered in night-blue against an almost empty ground.",
    chapter: "myself",
    image: blueRepose,
    tone: "#141c24",
  },
  {
    slug: "headwrap",
    title: "Headwrap",
    medium: "Oil on canvas",
    note: "A grisaille portrait lifted by a field of olive gold. The striped wrap does the talking.",
    chapter: "myself",
    image: headwrap,
    tone: "#26240f",
  },
  {
    slug: "many-faces",
    title: "Many Faces",
    medium: "Acrylic on canvas",
    note: "Faces stacked like rooms in a house, framed by hand-drawn pattern. Everyone watching, everyone watched.",
    chapter: "myself",
    image: manyFaces,
    tone: "#0b1a29",
  },
  {
    slug: "danfo-rush",
    title: "Danfo Rush",
    medium: "Oil on canvas",
    note: "Yellow buses, umbrellas and a thousand errands. The city as a single breathing organism dissolving into haze.",
    chapter: "environment",
    image: danfoRush,
    tone: "#2b2116",
  },
  {
    slug: "market-hour",
    title: "Market Hour",
    medium: "Oil on canvas",
    note: "Pepper piled in basins, a parasol against the sun, a quiet trade between neighbours.",
    chapter: "environment",
    image: marketHour,
    tone: "#3a1d17",
  },
  {
    slug: "open-field",
    title: "Open Field",
    medium: "Oil on canvas",
    note: "An ordinary afternoon: a pylon, two abandoned tyres, a stretch of grass that belongs to everyone.",
    chapter: "environment",
    image: openField,
    tone: "#262010",
  },
  {
    slug: "choir-in-blue",
    title: "Choir in Blue",
    medium: "Oil on canvas",
    note: "Voices and strings in ruffled white caps. Sound painted as colour: indigo, cream and a band of yellow.",
    chapter: "life",
    image: choirInBlue,
    tone: "#191a2e",
  },
  {
    slug: "procession",
    title: "Procession",
    medium: "Oil on canvas",
    note: "A congregation in white walks out of the church and into the light, the ground glowing beneath their feet.",
    chapter: "life",
    image: procession,
    tone: "#3a2112",
  },
  {
    slug: "highlife",
    title: "Highlife",
    medium: "Oil on canvas",
    note: "A dance caught mid-turn, lit in lime against the dusk. Joy, painted in the dark.",
    chapter: "life",
    image: highlife,
    tone: "#161618",
  },
  {
    slug: "portrait-in-sienna",
    title: "Portrait in Sienna",
    medium: "Oil wash study",
    note: "A single earth colour, a direct gaze. The bones of a painting before anything is added.",
    chapter: "studies",
    image: portraitInSienna,
    tone: "#2c1c14",
  },
  {
    slug: "seated-figure",
    title: "Seated Figure",
    medium: "Oil wash study",
    note: "Weight, rest and a plastic chair. A life study built only from tone.",
    chapter: "studies",
    image: seatedFigure,
    tone: "#24201f",
  },
  {
    slug: "street-study",
    title: "Street Study",
    medium: "Oil wash study",
    note: "Corrugated roofs, a palm, a parked car. A street drawn in umber before it becomes a place.",
    chapter: "studies",
    image: streetStudy,
    tone: "#231b1b",
  },
];

export const chapters: {
  id: Exclude<ChapterId, "studies">;
  numeral: string;
  title: string;
  kicker: string;
  blurb: string;
  accent: string;
}[] = [
  {
    id: "myself",
    numeral: "I",
    title: "Myself",
    kicker: "Portraits & interiors",
    blurb:
      "Women caught between rooms, between thoughts, behind curtains. Paint laid on thick enough to feel the knife.",
    accent: "#1f6fb2",
  },
  {
    id: "environment",
    numeral: "II",
    title: "My Environment",
    kicker: "Streets, markets, open ground",
    blurb:
      "The city as it is: bright yellow buses, pepper sellers, empty fields at the edge of things.",
    accent: "#e0a21b",
  },
  {
    id: "life",
    numeral: "III",
    title: "& Life",
    kicker: "Worship, music, celebration",
    blurb:
      "Choirs in full voice, congregations in white, couples mid-dance. Faith and joy as shared, public acts.",
    accent: "#c4522a",
  },
];

export const exhibitions = [
  { title: "Exodus", note: "First exhibition" },
  { title: "I Wait Where the Light Softens", note: "Exhibition" },
  { title: "Part of Survival", note: "Exhibition" },
  { title: "2024 Exhibition", note: "2024" },
];

export const INSTAGRAM = "https://www.instagram.com/__jameshannah/";

export const worksIn = (id: ChapterId) => works.filter((w) => w.chapter === id);
