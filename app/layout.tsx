import type { Metadata } from "next"
import "./globals.css"
import Header from "@/components/Header"
import AudioPlayer from "@/components/AudioPlayer"

export const metadata: Metadata = {
  title: "ManoboLit Archive",
  description: "A rule-based classification and retrieval system for Agusan Manobo oral literature and folk songs",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        {children}
        <AudioPlayer />
      </body>
    </html>
  )
}
