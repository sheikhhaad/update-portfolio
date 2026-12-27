import { Metadata } from "next";
import Homepage from "@/components/Homepage";

export const metadata: Metadata = {
  title: "Haad Sheikh | Full & MERN Stack Developer",
  description:
    "Portfolio of Haad Sheikh, a full-stack developer in Karachi. Web apps, mobile apps and side projects, with notes on how each one was built.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/",
  },
  openGraph: {
    title: "Haad Sheikh | Full & MERN Stack Developer",
    description:
      "Portfolio of Haad Sheikh, a full-stack developer in Karachi. Web apps, mobile apps and side projects, with notes on how each one was built.",
    url: "https://sheikhhaad.vercel.app/",
    siteName: "Haad Sheikh Portfolio",
    type: "website",
    images: [
      {
        url: "/Images/mypic.webp",
        width: 1200,
        height: 630,
        alt: "Haad Sheikh — Full & MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haad Sheikh | Full & MERN Stack Developer",
    description:
      "Full-stack developer in Karachi. I build web and mobile apps with React, Next.js and the MERN stack.",
    images: ["/Images/mypic.webp"],
  },
};

const page = () => {
  return <Homepage />;
};

export default page;
