import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Armaan Shahanshah — typedmindstrings OS 98",
  description:
    "Welcome to Armaan Shahanshah's personal computer. Senior Product Manager in YouTube Trust & Safety with 10+ years building 0→1 safety and security systems. Based in San Francisco.",
  openGraph: {
    title: "Armaan Shahanshah — typedmindstrings OS 98",
    description:
      "Explore Armaan's interactive Windows 98 personal desktop: Trust & Safety work, Projects & AI Lab, Social Profiles, and Pay It Forward office hours.",
    url: "https://typedmindstrings.com",
    siteName: "typedmindstrings",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Silkscreen:wght@400;700&family=Space+Grotesk:wght@400;500;600;700&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased overflow-hidden">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GT-NMJZJTTD"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GT-NMJZJTTD');
          `}
        </Script>
        {children}
        <Script
          src="https://chaverick.github.io/Select2Feedback/select2feedback.iife.js"
          data-project="typedmindstrings"
          data-api="https://select2feedback-api.armaan-shahanshah.workers.dev"
          data-theme="auto"
          data-categories="clarity:Typo / Clarity,idea:Thought / Idea,ux:Design / UX,bug:Bug"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
