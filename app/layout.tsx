/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prachi Mehndi Bhopal | Dedicated Bridal & Occasion Mehndi Artist",
  description:
    "Bespoke bridal mehndi, engagement, and festive henna artist based in Bhopal. Elegant, intricate designs tailored to your special occasions. Enquire on WhatsApp.",
  keywords: [
    "Mehndi artist Bhopal",
    "Bridal mehndi Bhopal",
    "Prachi Mehndi Bhopal",
    "Henna artist Bhopal MP",
    "Engagement mehndi Bhopal",
  ],
  openGraph: {
    title: "Prachi Mehndi Bhopal | Dedicated Bridal & Occasion Mehndi Artist",
    description:
      "Bespoke bridal mehndi and occasion henna designs serving all areas in Bhopal. Enquire on WhatsApp.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-[#111827]">
        {children}
      </body>
    </html>
  );
}
