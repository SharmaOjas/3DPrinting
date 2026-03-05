import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PrintHub - 3D Printing Marketplace",
  description: "Connect with top 3D printing services worldwide. Upload STL files, get instant price estimates, and have them printed by top-rated sellers near you.",
  keywords: ["3D printing", "STL files", "3D printing marketplace", "3D printing service", "print on demand"],
  authors: [{ name: "PrintHub Team" }],
  openGraph: {
    title: "PrintHub - 3D Printing Marketplace",
    description: "Connect with top 3D printing services worldwide.",
    url: "https://printhub.com",
    siteName: "PrintHub",
    images: [
      {
        url: "/next.svg",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PrintHub - 3D Printing Marketplace",
    description: "Connect with top 3D printing services worldwide.",
    images: ["/next.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow bg-gray-50">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
