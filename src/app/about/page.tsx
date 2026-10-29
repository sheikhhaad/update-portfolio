import { Metadata } from "next";
import AboutPageClient from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Haad Sheikh (sheikhhaad) — Front-End Developer at Digitano, MERN Stack specialist, academic background, and technical arsenal.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/about",
  },
  openGraph: {
    title: "About | Haad Sheikh — Sheikhhaad",
    description:
      "Learn about Haad Sheikh — Front-End & MERN Developer at Digitano. Education, experience, skills, and tools.",
    url: "https://sheikhhaad.vercel.app/about",
    siteName: "Haad Sheikh Portfolio",
    type: "profile",
    images: [
      {
        url: "/Images/mypic.webp",
        width: 1200,
        height: 630,
        alt: "Haad Sheikh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | Haad Sheikh — Sheikhhaad",
    description:
      "Learn about Haad Sheikh — Front-End & MERN Developer.",
    images: ["/Images/mypic.webp"],
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
