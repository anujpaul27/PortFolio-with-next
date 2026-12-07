import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anujpaul.vercel.app"),
  title: "Anuj Paul | Full-Stack Developer (MERN & Next.js)",
  description:
    "Full-Stack Developer who builds web applications with React, Next.js, TypeScript, Node.js, Express.js, and MongoDB, with hands-on experience in REST APIs, Stripe payments, real-time features, and AI integration. Delivered 2 deployed full-stack projects (Flixora, LinkUp), solved 200+ problems on Codeforces and CodeChef, and currently work as a Software Engineer at Arcscape (Evu Inc.), building and testing product features for launch in a remote team. Seeking a full-stack role where I can own features end to end, deliver reliable products, and grow into a dependable engineer.",
  keywords: [
    "Anuj Paul",
    "Anus Paul",
    "Software Developer in Sunamganj",
    "Top Dev Developer in Bangladesh",
    "Full-Stack Developer",
    "MERN Stack",
    "Next.js Developer",
    "Bangladesh",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Anuj Paul | Full-Stack Developer",
    description: "MERN & Next.js developer from Bangladesh.",
    url: "https://anujpaul.vercel.app",
    type: "website",
    images: ["/projects/profile-photo.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-base-200 text-base-content">
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
      </body>
    </html>
  );
}
