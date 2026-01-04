import type { Metadata } from "next";
import { Geist, Geist_Mono,Figtree, Josefin_Sans } from "next/font/google";
import "./globals.css";
import {ViewTransitions} from "next-view-transitions"

const figtree = Figtree({
    subsets: ['latin'],
    variable: '--font-figtree',
    display: 'swap',
});

const josefin = Josefin_Sans({
    subsets: ['latin'],
    variable: '--font-josefin',
    display: 'swap',
});

export const metadata: Metadata = {
  title: "JPA",
  description: "Jana Paraq Agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <ViewTransitions>
          <html lang="en">
          <body
              className={`${figtree.variable} ${josefin.variable} antialiased`}
          >
          {children}
          </body>
          </html>
      </ViewTransitions>

  );
}
