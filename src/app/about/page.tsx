import { Metadata } from "next";
import AboutPageClient from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: {
    template: "%s | Haad Sheikh",
    default: "About Haad Sheikh | Full Stack Developer",
  },
  description:
    "Discover Haad Sheikh — Full & MERN Stack Developer at Digitano. Skills, education, experience, projects, and professional journey.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/about",
  },
  openGraph: {
    title: "About Haad Sheikh | Full Stack Developer",
    description:
      "Explore Haad Sheikh's skills, education, professional experience, and journey as a Full & MERN Stack Developer.",
    url: "https://sheikhhaad.vercel.app/about",
    siteName: "Haad Sheikh Portfolio",
    type: "profile",
    images: [
      {
        url: "/Images/mypic.webp",
        width: 1200,
        height: 630,
        alt: "Haad Sheikh - Full & MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Haad Sheikh | Full Stack Developer",
    description:
      "Explore Haad Sheikh's skills, education, experience, and journey as a Full & MERN Developer.",
    images: ["/Images/mypic.webp"],
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
