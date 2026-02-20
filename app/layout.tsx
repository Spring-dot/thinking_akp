import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "Thinking AKP",
  description: "A space for projects, writing, visuals, academia, and thoughts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-screen bg-white dark:bg-black">
          <Navigation />
          <main className="container mx-auto px-4 py-12 max-w-4xl">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
