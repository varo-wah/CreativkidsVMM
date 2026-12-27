import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/outfit";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Creativkids VMM | Robotics, Engineering and Coding",
    template: "%s | Creativkids VMM"
  },
  description:
    "Creativkids VMM helps students build robotics, engineering, coding, Arduino, LEGO and advanced robotics skills through project-based learning.",
  metadataBase: new URL("https://creativkids-vmm.vercel.app")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-screen antialiased">
        <a className="sr-only focus:not-sr-only" href="#content">Skip to content</a>
        <Navbar />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
