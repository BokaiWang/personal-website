import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import "./globals.css";
import Footer from "./_components/Footer";

const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik" });
const title = "Kai Wang | Full-Stack Developer";
const description =
  "Kai Wang is a full-stack developer with over four years of React and TypeScript experience. Explore Kotoba Deck, a Japanese vocabulary app, and other projects.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bokaiwang.com"),
  title,
  description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    url: "./",
    siteName: "Kai Wang",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${rubik.variable} font-rubik text-brand-900 bg-brand-100 box-border dark:bg-none dark:bg-darkMode-800 dark:text-snow-500`}
      >
        <div className="bg-brand-200 absolute -z-10 rounded-full w-48 h-48 top-20 -left-10 blur-3xl sm:w-96 sm:h-96 sm:blur-[10rem]" />
        <div className="bg-brand-200 absolute -z-10 rounded-full w-48 h-48 -bottom-10 right-10 blur-3xl sm:w-96 sm:h-96 sm:blur-[10rem]" />
        <main className="overflow-hidden">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
