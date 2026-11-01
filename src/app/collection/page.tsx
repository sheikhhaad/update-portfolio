import { Metadata } from "next";
import ProjectsPageClient from "@/components/ProjectsPageClient";

export const metadata: Metadata = {
  title: {
    template: "%s | Haad Sheikh — Full & MERN Stack Developer",
    default: "Project Collection | Haad Sheikh — Full Stack",
  },
  description:
    "Explore Haad Sheikh's featured projects — Donation Web, Gemini Chatbot, Chat App, Blog App. Full & MERN Stack Developer portfolio.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/collection",
  },
  openGraph: {
    title: "Project Collection | Haad Sheikh — Full Stack",
    description:
      "Browse Haad Sheikh's featured production projects — Donation Web, Gemini Chatbot, Chat App, Blog App. Full & MERN Stack portfolio.",
    url: "https://sheikhhaad.vercel.app/collection",
    siteName: "Haad Sheikh Portfolio",
    type: "website",
    images: [
      {
        url: "/Images/donationweb.png",
        width: 1200,
        height: 630,
        alt: "Haad Sheikh Featured Projects Collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Collection | Haad Sheikh — Full Stack",
    description:
      "Explore Haad Sheikh's featured production projects — Donation Web, Gemini Chatbot, Chat App, Blog App.",
    images: ["/Images/donationweb.png"],
  },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
