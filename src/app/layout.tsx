import type { Metadata, Viewport } from "next";
import { Quicksand, Syne } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteBackground from "@/components/SiteBackground";
import SmoothScroll from "@/components/SmoothScroll";
import RevealObserver from "@/components/RevealObserver";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-quicksand-local",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne-local",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Haad Sheikh — Portfolio",
    default: "Haad Sheikh | Full & MERN Stack Developer",
  },
  description:
    "Full & MERN Stack Developer at Digitano, Karachi. Building high-performance digital products and scalable web applications.",
  keywords: [
    "sheikhhaad",
    "Haad Sheikh",
    "Sheikh Haad",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Full-Stack Web Developer",
    "Pakistan Web Developer",
    "Creative Developer",
    "Digitano",
    "Portfolio",
  ].join(", "),
  authors: [{ name: "Haad Sheikh", url: "https://sheikhhaad.vercel.app" }],
  creator: "Haad Sheikh",
  publisher: "Haad Sheikh",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://sheikhhaad.vercel.app"),
  alternates: {
    canonical: "https://sheikhhaad.vercel.app/",
  },
  openGraph: {
    title: "Haad Sheikh | Full & MERN Stack Developer",
    description:
      "Full & MERN Stack Developer at Digitano, Karachi. Building high-performance digital products and scalable web experiences.",
    url: "https://sheikhhaad.vercel.app/",
    siteName: "Haad Sheikh Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/Images/mypic.webp",
        width: 1000,
        height: 1000,
        alt: "Haad Sheikh — Full & MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haad Sheikh | Full & MERN Stack Developer",
    description:
      "Full & MERN Stack Developer at Digitano, Karachi. Building high-performance digital products.",
    images: ["/Images/mypic.webp"],
    creator: "@_sheikhhaad",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google15fb58c5970a9be8",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030407",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://sheikhhaad.vercel.app/#person",
        name: "Haad Sheikh",
        alternateName: ["Haad Sheikh","Sheikh Haad", "sheikhhaad", "Sheikhhaad"],
        url: "https://sheikhhaad.vercel.app",
        image: "https://sheikhhaad.vercel.app/Images/mypic.webp",
        jobTitle: "Full & MERN Stack Developer",
        worksFor: {
          "@type": "Organization",
          name: "Digitano (Private) Limited",
        },
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "SMIT (Saylani Mass IT Training)",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Virtual University of Pakistan",
          },
        ],
        sameAs: [
          "https://github.com/sheikhhaad",
          "https://www.linkedin.com/in/sheikhhaad/",
          "https://www.facebook.com/sheikhhaad0",
          "https://instagram.com/sheikhhaad_",
          "https://x.com/_sheikhhaad",
          "https://www.youtube.com/@HaadSheikh-s6y",
        ],
        knowsAbout: [
          "Full & MERN Development",
          "MERN Stack",
          "React.js",
          "Next.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Tailwind CSS",
          "Three.js",
          "TypeScript",
          "JavaScript",
          "React Native",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://sheikhhaad.vercel.app/#website",
        url: "https://sheikhhaad.vercel.app",
        name: "Sheikhhaad Portfolio",
        description:
          "Portfolio of Haad Sheikh — Full & MERN Stack Developer.",
        publisher: {
          "@id": "https://sheikhhaad.vercel.app/#person",
        },
      },
    ],
  };


  return (
    <html
      lang="en"
      className={`${quicksand.variable} ${syne.variable} font-sans`}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Context"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>

      {/* ✅ NO bg-[#030407] here — html + SiteBackground handle it */}
      <body className="antialiased min-h-screen flex flex-col text-[#F4F5F8] selection:bg-[#D4FF24] selection:text-[#030407]">
        {/* ✅ 1. Fixed background — z-0, sits above html canvas but below content */}
      <SmoothScroll>
        <SiteBackground />
        <RevealObserver />

        {/* ✅ 2. Navbar — highest layer, always clickable above bg + content */}
        <div className="relative z-30">
          <Navbar />
        </div>

        {/* ✅ 3. Page content */}
        <main className="relative z-10 flex-grow">{children}</main>

        {/* ✅ 4. Footer — above bg, below navbar */}
        <div className="relative z-20">
          <Footer />
        </div>
      </SmoothScroll>
      </body>
    </html>
  );
}