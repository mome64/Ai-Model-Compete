import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SidebarProvider } from "@/contexts/sidebar-context.jsx";
import { ThemeProvider } from "@/contexts/theme-context.jsx";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "AI Model Arena",
  description: "Next-generation AI Model Evaluation Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground`}
      >
        <SidebarProvider>
          <ThemeProvider>
            <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
              <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link
                  href="/"
                  className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
                >
                  AI Arena
                </Link>
                <nav className="flex gap-4">
                  <Link href="/arena">
                    <Button
                      variant="ghost"
                      className="text-gray-300 hover:text-white hover:bg-gray-800"
                    >
                      Arena
                    </Button>
                  </Link>
                </nav>
              </div>
            </header>
            <main className="container mx-auto">{children}</main>
          </ThemeProvider>
        </SidebarProvider>
      </body>
    </html>
  );
}
