import type { Metadata } from "next";
import { Inter } from "next/font/google"; 
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Premium Framer Website Templates",
  description: "Launch your online business with a premium Framer website template.",
  icons: [
    {
      rel: "icon",
      url: "https://framerusercontent.com/images/7U4nnWQania15MuCxpUcnftbgN8.png",
      media: "(prefers-color-scheme: light)",
    },
    {
      rel: "icon",
      url: "https://framerusercontent.com/images/3lHNrIUX2kOFaK6XVWAoBAk2Ns4.png",
      media: "(prefers-color-scheme: dark)",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}