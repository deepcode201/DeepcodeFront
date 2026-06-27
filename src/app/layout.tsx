import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Deep Code — We Build Digital Products That Scale",
  description:
    "Deep Code is a full-stack development studio specializing in high-performance web applications, mobile platforms, and cloud infrastructure — engineered for businesses that demand precision and scale.",
  keywords: [
    "software development",
    "web development",
    "mobile apps",
    "cloud",
    "DevOps",
    "AI integration",
  ],
  openGraph: {
    title: "Deep Code — We Build Digital Products That Scale",
    description:
      "A full-stack development studio building digital products that scale. Precision engineering for ambitious teams.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
