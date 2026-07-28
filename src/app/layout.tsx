import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
  
export const metadata: Metadata = {
  title: "Linear",
  description: "Samahan Sys-Dev Front-End Assessment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
