import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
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
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-950 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
