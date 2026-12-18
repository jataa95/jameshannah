import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Hannah James — Visual Artist",
  description:
    "Paintings by Hannah James about herself, her environment and life: portraits, city streets, choirs and processions in oil and acrylic.",
  openGraph: {
    title: "Hannah James — Visual Artist",
    description: "My art speaks about myself, my environment and life.",
    images: ["/works/behind-the-curtain.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f1eadf",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
