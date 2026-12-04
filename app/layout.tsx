import type { Metadata } from "next";
import { Poppins, Unbounded } from "next/font/google";
import "@daypicker/react/style.css";
import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import Navbar from "./_components/navigation/Navbar";
import Footer from "./_components/footer/Footer";
import { Providers } from "./providers";
import ToastProvider from "./_components/toast/ToastProvider";
import { Suspense } from "react";

// Font Awesome CSS is imported above, so stop it injecting its own at runtime
config.autoAddCss = false;

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Holidaze | Home",
  description:
    "Discover and book unique venues with Holidaze. Explore a variety of event spaces and find the perfect location for your next meeting, celebration or special occasion.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${unbounded.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col relative">
        {/* Navigation */}
        <Suspense fallback={null}>
          <Navbar />
        </Suspense>
        <ToastProvider />
        <main className="flex flex-col flex-1">
          <Suspense fallback={null}>
            <Providers>{children}</Providers>
          </Suspense>
        </main>
        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
