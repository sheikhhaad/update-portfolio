import { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: {
    template: "%s | Haad Sheikh — Full & MERN Stack Developer",
    default: "Contact Haad Sheikh | Full Stack Developer",
  },
  description:
    "Get in touch with Haad Sheikh — Full & MERN Stack Developer. Available for freelance, contracts, and collaborations. Based in Karachi, PK.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/contact",
  },
  openGraph: {
    title: "Contact Haad Sheikh | Full Stack Developer",
    description:
      "Hire Haad Sheikh for web projects, collaborations, and inquiries. Full & MERN Stack Developer available for contracts and freelance work.",
    url: "https://sheikhhaad.vercel.app/contact",
    siteName: "Haad Sheikh Portfolio",
    type: "website",
    images: [
      {
        url: "/Images/mypic.webp",
        width: 1200,
        height: 630,
        alt: "Contact Haad Sheikh — Full & MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Haad Sheikh | Full Stack Developer",
    description:
      "Get in touch with Haad Sheikh for web development projects, collaborations, and inquiries.",
    images: ["/Images/mypic.webp"],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
