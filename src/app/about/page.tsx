import { Metadata } from "next";
import AboutPageClient from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Haad Sheikh — how I got into web development, the teams I've worked with, what I'm studying and the tools I reach for.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/about",
  },
  openGraph: {
    title: "About Haad Sheikh | Full-stack developer in Karachi",
    description:
      "The short version: how I got into web development, where I've worked, what I'm learning now and the tools I reach for.",
    url: "https://sheikhhaad.vercel.app/about",
    siteName: "Haad Sheikh Portfolio",
    type: "profile",
    images: [
      {
        url: "/Images/mypic.webp",
        width: 1200,
        height: 630,
        alt: "Haad Sheikh, full-stack developer in Karachi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Haad Sheikh | Full-stack developer in Karachi",
    description:
      "How I got into web development, where I've worked and what I'm learning now.",
    images: ["/Images/mypic.webp"],
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
