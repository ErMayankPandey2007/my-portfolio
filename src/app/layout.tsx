import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/fraunces-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090909" },
    { media: "(prefers-color-scheme: light)", color: "#fffaf4" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mayankpandey.dev"),
  title: {
    default: "Mayank Pandey | Full Stack & MERN Stack Developer",
    template: "%s | Mayank Pandey",
  },
  description:
    "Portfolio of Mayank Pandey — Full Stack & MERN Stack Developer specializing in React.js, Next.js, Node.js, MongoDB, Flutter, custom CRM, and ERP software.",
  keywords: [
    "Mayank Pandey",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Flutter Developer",
    "Custom CRM Software",
    "ERP Software Developer",
    "DigiCoders Technologies",
    "Web Developer India",
  ],
  authors: [{ name: "Mayank Pandey", url: "https://mayankpandey.dev" }],
  creator: "Mayank Pandey",
  publisher: "Mayank Pandey",
  category: "Technology",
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
  alternates: {
    canonical: "https://mayankpandey.dev",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mayankpandey.dev",
    title: "Mayank Pandey | Full Stack & MERN Stack Developer",
    description:
      "Building scalable, secure, and high-performance web, mobile, CRM, and ERP solutions with modern technologies.",
    siteName: "Mayank Pandey Portfolio",
    images: [
      {
        url: "/images/mayank-profile.jpg",
        width: 800,
        height: 800,
        alt: "Mayank Pandey - Full Stack & MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayank Pandey | Full Stack & MERN Stack Developer",
    description:
      "Full Stack & MERN Stack Developer building scalable web, mobile, CRM, and ERP solutions.",
    images: ["/images/mayank-profile.jpg"],
  },
  appleWebApp: {
    capable: true,
    title: "Mayank Pandey Portfolio",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  referrer: "origin-when-cross-origin",
  other: {
    "revisit-after": "7 days",
    distribution: "global",
    rating: "general",
    language: "English",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Mayank Pandey",
      jobTitle: "Full Stack & MERN Stack Developer",
      url: "https://mayankpandey.dev",
      image: "https://mayankpandey.dev/images/mayank-profile.jpg",
      sameAs: [
        "https://github.com/ErMayankPandey2007",
        "https://www.linkedin.com/in/mayank-pandey-2007-june/",
        "https://www.instagram.com/mayankpandey5930/",
      ],
      worksFor: {
        "@type": "Organization",
        name: "DigiCoders Technologies Pvt. Ltd.",
      },
      knowsAbout: [
        "MERN Stack",
        "React.js",
        "Next.js",
        "Node.js",
        "MongoDB",
        "Flutter",
        "Python",
        "Django",
        "CRM Software",
        "ERP Software",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Mayank Pandey Portfolio",
      url: "https://mayankpandey.dev",
      author: {
        "@type": "Person",
        name: "Mayank Pandey",
      },
    },
  ];

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${fraunces.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
