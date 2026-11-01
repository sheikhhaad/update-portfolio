import { Metadata } from "next";
import Homepage from "@/components/Homepage";

export const metadata: Metadata = {
  title: {
    template: "%s | Haad Sheikh — Full & MERN Stack Developer",
    default: "Haad Sheikh | Full & MERN Stack Developer",
  },
  description:
    "Official portfolio of Haad Sheikh — Full & MERN Stack Developer building high-performance web products and digital experiences.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/",
  },
  openGraph: {
    title: "Haad Sheikh | Full & MERN Stack Developer",
    description:
      "Full & MERN Stack Developer building high-performance digital products and scalable web experiences.",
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
      "Full & MERN Stack Developer building high-performance digital products.",
    images: ["/Images/mypic.webp"],
  },
};

const page = () => {
  
  return <Homepage />;
};

export default page;
