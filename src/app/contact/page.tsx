import { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Haad Sheikh (sheikhhaad) for front-end engineering, full-stack MERN development, contracts, and collaborations.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/contact",
  },
  openGraph: {
    title: "Contact | Haad Sheikh — Sheikhhaad",
    description:
      "Get in touch with Haad Sheikh for web development projects, collaborations, and inquiries.",
    url: "https://sheikhhaad.vercel.app/contact",
    siteName: "Haad Sheikh Portfolio",
    type: "website",
    images: [
      {
        url: "/Images/mypic.webp",
        width: 1200,
        height: 630,
        alt: "Contact Haad Sheikh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Haad Sheikh — Sheikhhaad",
    description:
      "Get in touch with Haad Sheikh for web development projects.",
    images: ["/Images/mypic.webp"],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
