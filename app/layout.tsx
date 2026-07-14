import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Inter, Poppins } from "next/font/google"
import { Suspense } from "react"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Shravan | AIML Engineer & Data Analyst",
  description:
    "Portfolio of Shravan — AIML Engineer & Data Analyst. Projects, experience, and contact information.",
  authors: [{ name: "Shravan" }],
  creator: "Shravan",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Shravan | AIML Engineer & Data Analyst",
    description:
      "Explore projects, experience, and contact details of Shravan — AIML Engineer & Data Analyst.",
    url: "https://example.com",
    siteName: "Shravan Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shravan | AIML Engineer & Data Analyst",
    description:
      "Explore projects, experience, and contact details of Shravan — AIML Engineer & Data Analyst.",
  },
  generator: "v0.app",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark scroll-smooth antialiased ${inter.variable} ${poppins.variable}`}>
      <body className="font-sans bg-background text-foreground">
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
