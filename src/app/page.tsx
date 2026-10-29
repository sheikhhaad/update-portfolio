import { Metadata } from "next";
import Homepage from "@/components/Homepage";

export const metadata: Metadata = {
  title: "Haad Sheikh | Front-End & MERN Developer — Sheikhhaad",
  description:
    "Official portfolio of Haad Sheikh (sheikhhaad) — Front-End & MERN Stack Developer transforming complex ideas into scalable, high-performance web products.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/",
  },
  openGraph: {
    title: "Haad Sheikh | Front-End & MERN Developer — Sheikhhaad",
    description:
      "Front-End & MERN Stack Developer transforming complex ideas into high-performance digital products.",
    url: "https://sheikhhaad.vercel.app/",
    siteName: "Haad Sheikh Portfolio",
    type: "website",
    images: [
      {
        url: "/Images/mypic.webp",
        width: 1200,
        height: 630,
        alt: "Haad Sheikh — Creative Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haad Sheikh | Front-End & MERN Developer — Sheikhhaad",
    description:
      "Front-End & MERN Stack Developer transforming complex ideas into high-performance digital products.",
    images: ["/Images/mypic.webp"],
  },
};

const page = () => {
  return <Homepage />;
};

export default page;
