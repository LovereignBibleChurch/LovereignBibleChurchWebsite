import type React from "react"
import localFont from "next/font/local"
import "./globals.css"
import Navbar from "@/components/Navbar"
import PartnerBadge from "@/components/partner/JWBMPartnerBadge";
import TrilogyBadge from "@/components/partner/TrilogyBadge"
import EventCountdownBadge from "@/components/ui/EventCountdownBadge"
import { getEvents } from "@/sanity/lib/queries"
import { CartProvider } from "@/components/cart/CartProvider"
import FooterSwitch from "@/components/FooterSwitch"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"

const montserrat = localFont({
  src: [
    { path: "../../public/fonts/MontserratAlternates-Light.ttf", weight: "300", style: "normal" },
    { path: "../../public/fonts/MontserratAlternates-Regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/MontserratAlternates-Italic.ttf", weight: "400", style: "italic" },
    { path: "../../public/fonts/MontserratAlternates-Medium.ttf", weight: "500", style: "normal" },
    { path: "../../public/fonts/MontserratAlternates-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../../public/fonts/MontserratAlternates-Bold.ttf", weight: "700", style: "normal" },
    { path: "../../public/fonts/MontserratAlternates-BoldItalic.ttf", weight: "700", style: "italic" },
  ],
  variable: "--font-montserrat",
  display: "swap",
})

export const metadata = {
  title: "Lovereign Bible Church",
  description: "Making a people ready for God",
  themeColor: "#0b0b0a",
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const events = await getEvents();
  
  return (
    <html lang="en">
      <body className={`${montserrat.variable} font-sans`}>
        <CartProvider>
          <div className="flex flex-col min-h-screen bg-black">
            <a href="#main-content" className="skip-link">Skip to content</a>
            <Navbar />
            <main id="main-content" className="flex-grow">{children}</main>
            <FooterSwitch />
          </div>
          <TrilogyBadge />
          <PartnerBadge />
        </CartProvider>
        <EventCountdownBadge events={events} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
