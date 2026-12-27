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

/**
 * First-visit intro controller. Runs inline before the body paints so the
 * overlay is hidden for returning visitors (same tab), reduced-motion users
 * and anyone without JavaScript. It marks the tab as "seen" immediately, keeps
 * the intro up for at least ~0.7s, and exits after load or at 1.3s — whichever
 * comes first. The page underneath is server-rendered normally.
 */
const PRELOADER_SCRIPT = `(function(){var d=document.documentElement;try{var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduce){d.dataset.preloader="skip";return;}var seen=false;try{seen=sessionStorage.getItem("haad-intro-seen")==="1";}catch(e){}if(seen){d.dataset.preloader="skip";return;}try{sessionStorage.setItem("haad-intro-seen","1");}catch(e){}d.dataset.preloader="show";var finished=false;var started=Date.now();function finish(){if(finished)return;finished=true;d.dataset.preloader="done";}var cap=window.setTimeout(finish,1300);window.addEventListener("load",function(){var wait=Math.max(0,700-(Date.now()-started));window.setTimeout(function(){window.clearTimeout(cap);finish();},wait);},{once:true});}catch(e){d.dataset.preloader="skip";}})();`;

export const metadata: Metadata = {
  title: {
    template: "%s | Haad Sheikh",
    default: "Haad Sheikh | Full & MERN Stack Developer",
  },
  description:
    "Haad Sheikh is a full-stack developer in Karachi. I build web and mobile apps with React, Next.js, React Native and the MERN stack.",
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
      "Portfolio of Haad Sheikh, a full-stack developer in Karachi. Web apps, mobile apps and side projects, with notes on how each one was built.",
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
      "Full-stack developer in Karachi. I build web and mobile apps with React, Next.js and the MERN stack.",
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
        alternateName: ["Haad Sheikh", "Sheikh Haad", "sheikhhaad", "Sheikhhaad"],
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
          "TypeScript",
          "JavaScript",
          "React Native",
          "Firebase",
          "Socket.IO",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://sheikhhaad.vercel.app/#website",
        url: "https://sheikhhaad.vercel.app",
        name: "Sheikhhaad Portfolio",
        description: "Portfolio of Haad Sheikh — Full & MERN Stack Developer.",
        publisher: {
          "@id": "https://sheikhhaad.vercel.app/#person",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${quicksand.variable} ${syne.variable} font-sans`}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Context"
        />
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>

      <body className="antialiased min-h-screen flex flex-col text-[#F4F5F8] selection:bg-[#D4FF24] selection:text-[#030407]">
        {/* First-visit intro — hidden by default, shown by the inline script above */}
        <div id="site-preloader" aria-hidden="true">
          <div className="site-preloader__inner">
            <div className="site-preloader__mark">
              <span className="site-preloader__initials">HS</span>
              <span className="site-preloader__dot" />
            </div>
            <p className="site-preloader__name">HAAD SHEIKH</p>
            <p className="site-preloader__note">Karachi · full-stack developer</p>
            <div className="site-preloader__track">
              <span className="site-preloader__bar" />
            </div>
          </div>
        </div>

        <SmoothScroll>
          <SiteBackground />
          <RevealObserver />

          {/* Navbar — highest layer, always clickable above background + content */}
          <div className="relative z-30">
            <Navbar />
          </div>

          {/* Page content */}
          <main className="relative z-10 flex-grow overflow-x-clip">{children}</main>

          {/* Footer — above background, below navbar */}
          <div className="relative z-20">
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
