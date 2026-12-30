import "./globals.css";

import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import QueryProvider from "@/providers/QueryProvider";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "sonner";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata = {
  title: "VoyageAI",
  description: "AI-powered travel planning platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable}`}>
      <body className="antialiased">
        <QueryProvider>
          <AuthProvider>
            <Navbar />
            <main className="min-h-screen pt-18">{children}</main>
            <Footer />
          </AuthProvider>
        </QueryProvider>

        <Toaster theme="light" position="top-center" richColors />
      </body>
    </html>
  );
}
