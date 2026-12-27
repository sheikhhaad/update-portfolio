import { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Haad Sheikh — email, WhatsApp or the form. Based in Karachi, open to freelance projects, contracts and full-time roles.",
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/contact",
  },
  openGraph: {
    title: "Contact Haad Sheikh | Full-stack developer in Karachi",
    description:
      "Have a project, a rough idea or a frontend that needs fixing? Tell me what you're working on and I'll get back to you.",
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
    title: "Contact Haad Sheikh | Full-stack developer in Karachi",
    description:
      "Get in touch with Haad Sheikh for web projects, contracts and full-time roles. Based in Karachi.",
    images: ["/Images/mypic.webp"],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
