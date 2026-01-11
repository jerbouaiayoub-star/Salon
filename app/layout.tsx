import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

// Elegant serif font for headings
const playfair = Playfair_Display({
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
  variable: "--font-playfair",
  display: 'swap',
});

// Clean sans-serif for body text
const montserrat = Montserrat({
  weight: ['300', '400', '500', '600'],
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Luxury Salon Booking",
  description: "Book your appointment at our exclusive beauty salon",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${montserrat.variable} antialiased`}
        style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
