import { Metadata } from "next";
import ProjectsPageClient from "@/components/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Haad Sheikh — web apps, mobile apps and UI experiments, with a short write-up on what each one does and how it's built.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/collection",
  },
  openGraph: {
    title: "Projects | Haad Sheikh",
    description:
      "A collection of things I've built: web apps, mobile apps and UI experiments, with notes on how each one works.",
    url: "https://sheikhhaad.vercel.app/collection",
    siteName: "Haad Sheikh Portfolio",
    type: "website",
    images: [
      {
        url: "/Images/donationweb.png",
        width: 1200,
        height: 630,
        alt: "Projects by Haad Sheikh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Haad Sheikh",
    description:
      "Web apps, mobile apps and UI experiments by Haad Sheikh, with notes on how each one is built.",
    images: ["/Images/donationweb.png"],
  },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
