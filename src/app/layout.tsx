import type { Metadata } from "next";
import "./globals.css";
import Header from "@/component/Header";  // ya Navbar agar wo naam hai
import Footer from "@/component/Footer";  // optional

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Portfolio built with Next.js and Tailwind CSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white">
        <Header /> {/* ya <Navbar /> agar tumne Header ke bajaye Navbar banaya ho */}
        <main className="pt-24 min-h-screen">{children}</main>
        <Footer /> {/* Optional — hata bhi sakti ho agar abhi nahi banaya */}
      </body>
    </html>
  );
}

