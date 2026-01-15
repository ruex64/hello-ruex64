import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Ruex64 | Frontend Developer",
  description: "Frontend developer · Web apps · Integrations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Sansita+One&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${raleway.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
