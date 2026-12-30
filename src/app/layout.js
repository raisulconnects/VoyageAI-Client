import "./globals.css";

import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import QueryProvider from "@/providers/QueryProvider";
import { AuthProvider } from "@/context/AuthContext";
import ThemedToaster from "@/providers/ThemedToaster";
import { themeScript } from "@/lib/theme-script";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata = {
  title: "VoyageAI",
  description: "AI-powered travel planning platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable}`} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <QueryProvider>
          <AuthProvider>
            <Navbar />
            <main className="min-h-screen pt-22">{children}</main>
            <Footer />
          </AuthProvider>
        </QueryProvider>

        <ThemedToaster />
      </body>
    </html>
  );
}
