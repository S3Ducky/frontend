import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

const siteUrl = "https://s3ducky.app"
const ogImage = "https://s3ducky.app/og-image.png"
const twitterHandle = "@s3ducky"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "S3Ducky — Advanced S3 Bucket Explorer",
    template: "%s | S3Ducky",
  },
  description:
    "S3Ducky is a modern, secure desktop experience for exploring, managing, and downloading AWS S3 bucket content with confidence.",
  keywords: [
    "S3",
    "AWS",
    "object storage",
    "desktop app",
    "file manager",
    "cloud explorer",
  ],
  generator: "Cascade",
  applicationName: "S3Ducky",
  authors: [{ name: "S3Ducky", url: siteUrl }],
  icons: {
    icon: [
      { url: "/S3DuckyLogo.ico", type: "image/x-icon" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "S3Ducky — Advanced S3 Bucket Explorer",
    description:
      "Discover a beautifully crafted S3 management experience with secure credential handling, intelligent filtering, and buttery-smooth UX.",
    url: siteUrl,
    siteName: "S3Ducky",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Preview of the S3Ducky desktop application UI",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    creator: twitterHandle,
    site: twitterHandle,
    title: "S3Ducky — Advanced S3 Bucket Explorer",
    description:
      "A bold reimagining of the S3 browsing experience with a focus on security, clarity, and speed.",
    images: [ogImage],
  },
  themeColor: "#f9fafb",
  category: "software",
  alternates: {
    canonical: siteUrl,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
