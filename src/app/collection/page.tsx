import { Metadata } from "next";
import ProjectsPageClient from "@/components/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Collection",
  description:
    "Explore Haad Sheikh's (sheikhhaad) featured projects and applications — Donation Web, Gemini Chatbot, Chat App, Blog App, SMW Global, and more.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/collection",
  },
  openGraph: {
    title: "Collection | Haad Sheikh — Sheikhhaad",
    description:
      "Explore Haad Sheikh's featured projects — Donation Web, Gemini Chatbot, Chat App, Blog App, and more.",
    url: "https://sheikhhaad.vercel.app/collection",
    siteName: "Haad Sheikh Portfolio",
    type: "website",
    images: [
      {
        url: "/Images/donationweb.png",
        width: 1200,
        height: 630,
        alt: "Haad Sheikh Featured Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Collection | Haad Sheikh — Sheikhhaad",
    description:
      "Explore Haad Sheikh's featured production projects.",
    images: ["/Images/donationweb.png"],
  },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
