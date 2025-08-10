import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Milli Kütüphane | National Library of Turkey',
  description: 'Modern ve interaktif Türkiye Milli Kütüphanesi web sitesi',
  keywords: 'Milli Kütüphane, National Library, Turkey, Türkiye, Kütüphane',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>{children}</body>
    </html>
  )
}