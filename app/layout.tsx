import type { Metadata } from "next";
import { Mona_Sans, Merienda } from "next/font/google";

import "@/public/assets/css/bootstrap.css";
import "@/public/assets/css/style.css";
import "@/public/assets/css/responsive.css";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import 'swiper/css/effect-fade'

const monaSans = Mona_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const merienda = Merienda({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aventour - Travel & Tour Booking Platform",
  description:
    "Discover and book unforgettable travel experiences with Aventour. Explore adventure tours, holiday packages, and curated travel destinations worldwide.",
  keywords: [
    "travel",
    "tour booking",
    "holiday packages",
    "adventure travel",
    "Aventour",
  ],
  openGraph: {
    title: "Aventour - Travel & Tour Booking Platform",
    description:
      "Explore curated travel experiences, adventure tours, and holiday packages worldwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${monaSans.className} ${merienda.className}`}>
        {children}
      </body>
    </html>
  );
}
