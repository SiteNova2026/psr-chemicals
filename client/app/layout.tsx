import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Manrope,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import "./styles/Button.scss";
import "./styles/animate.scss";
import PageLoader from "./layouts/PageLoader";
import ScrollAnimations from "./components/common/ScrollAnimations";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PSR Chemicals | Reliable Chemical Solutions",
  description:
    "Dependable chemical solutions, backed by the experience and care your operations deserve.",
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${manrope.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PageLoader />
        <ScrollAnimations />
        {children}
      </body>
    </html>
  );
}
