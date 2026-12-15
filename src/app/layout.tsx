import "@/styles/globals.css";

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import Footer from "@/app/_components/footer";
import NavBar from "@/app/_components/nav-bar";
import { TRPCReactProvider } from "@/trpc/react";
import { AuthSessionProvider } from "@/app/_components/session-provider";

// Google only serves the merged, wider "Big Shoulders" family, so the static Display cut is self-hosted.
const bigShoulders = localFont({
  variable: "--font-big-shoulders",
  src: [
    { path: "./fonts/big-shoulders-display-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/big-shoulders-display-latin-800-normal.woff2", weight: "800" },
  ],
});

const publicSans = localFont({
  variable: "--font-public-sans",
  src: "./fonts/public-sans-latin-normal.woff2",
  weight: "400 600",
});

const rajdhani = localFont({
  variable: "--font-rajdhani",
  src: [
    { path: "./fonts/rajdhani-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/rajdhani-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/rajdhani-latin-700-normal.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  title: {
    default: "UC CSA | Construction Student Association",
    template: "%s | UC CSA",
  },
  description:
    "The Construction Student Association at the University of Cincinnati: building future builders.",
};

export const viewport: Viewport = {
  themeColor: "#173a57",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bigShoulders.variable} ${publicSans.variable} ${rajdhani.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthSessionProvider>
          <TRPCReactProvider>
            <a
              href="#main"
              className="absolute -top-16 left-4 z-100 rounded-[10px] bg-charcoal px-4 py-[0.6rem] text-white focus:top-4"
            >
              Skip to content
            </a>
            <NavBar />
            <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
              {children}
            </main>
            <Footer />
          </TRPCReactProvider>
        </AuthSessionProvider>
      </body>
    </html>
  );
}
