import type { Metadata } from "next";
import Script from "next/script";
import { IBM_Plex_Mono, Silkscreen, Space_Grotesk, VT323 } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  variable: "--font-silkscreen",
  weight: ["400", "700"],
});

const vt323 = VT323({
  subsets: ["latin"],
  variable: "--font-vt323",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Armaan Shahanshah — typedmindstrings OS 98",
  description:
    "Welcome to Armaan Shahanshah's personal computer. Product Manager in YouTube Trust & Safety, AI tinkerer, maker, and explorer based in San Francisco.",
  openGraph: {
    title: "Armaan Shahanshah — typedmindstrings OS 98",
    description:
      "Explore Armaan's interactive Windows 98 personal desktop: Trust & Safety work, AI Lab prototypes, Projects, The Workshop, Notepad, and socials.",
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
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} ${silkscreen.variable} ${vt323.variable}`}
    >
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
      </body>
    </html>
  );
}
