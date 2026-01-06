import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevStudio | Premium Web Development & Design",
  description: "Silicon Valley standard web development and UI/UX design. I build high-converting, modern websites for ambitious startups.",
  keywords: ["Next.js", "Web Development", "UI/UX Design", "Silicon Valley", "React", "TypeScript"],
  openGraph: {
    title: "DevStudio | Premium Web Development & Design",
    description: "Silicon Valley standard web development and UI/UX design. High-converting, modern websites.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "DevStudio",
    "image": "https://www.example.com/og-image.jpg",
    "description": "Premium Web Development & Design services for startups.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "San Francisco",
      "addressRegion": "CA",
      "addressCountry": "US"
    },
    "priceRange": "$$$",
    "telephone": "+1-555-0100"
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
