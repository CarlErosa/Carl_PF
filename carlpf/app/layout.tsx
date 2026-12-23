import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import MotionProvider from "./components/MotionProvider";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

// Self-hosted: Google Fonts sometimes returns URLs that Turbopack cannot parse, which breaks `next dev`.
const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  variable: "--font-inter",
});

const geistMono = localFont({
  src: "./fonts/geist-mono.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
});

const playfair = localFont({
  src: "./fonts/playfair-display.woff2",
  weight: "400 900",
  variable: "--font-playfair",
});

export const viewport: Viewport = {
  themeColor: "#f6f1e7",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Carl Erosa | Software & Cloud Engineer",
    template: "%s | Carl Erosa",
  },
  description:
    "Software & Cloud Engineer specializing in scalable backend systems, cloud infrastructure, CI/CD pipelines, and full-stack web development.",
  openGraph: { type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${geistMono.variable} ${playfair.variable} antialiased`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme');var d=t==='dark';document.documentElement.classList.toggle('dark',d);})();(function(){try{var r=document.documentElement;if(sessionStorage.getItem('intro')){r.dataset.intro='seen';}else{sessionStorage.setItem('intro','1');setTimeout(function(){r.dataset.intro='seen';},2500);}}catch(e){}})();`,
          }}
        />
        <SmoothScroll />
        <MotionProvider>
          <div className="min-h-screen with-sidebar">{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}
