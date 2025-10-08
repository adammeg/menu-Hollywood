import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { MenuProvider } from "@/lib/menu-context"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Hollywood Café & Lounge",
  description: "Experience luxury dining with our exquisite selection of gourmet dishes and premium beverages",
  generator: "Next.js",
  icons: {
    icon: "/holy-logo.jpg",
    shortcut: "/holy-logo.jpg",
    apple: "/holy-logo.jpg",
  },
  openGraph: {
    title: "Hollywood Café & Lounge",
    description: "Experience luxury dining with our exquisite selection of gourmet dishes and premium beverages",
    images: ["/holy-logo.jpg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          <MenuProvider>{children}</MenuProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
