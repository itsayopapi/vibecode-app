import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { Syne, DM_Mono } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '600', '700', '800'],
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['300', '400'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'VibeCode — Code Without Fear',
  description: 'A browser-based IDE for complete beginners, career-switchers, and students. AI-guided. Zero installs. Just open and build.',
  keywords: ['learn to code', 'coding for beginners', 'browser IDE', 'AI coding assistant'],
  openGraph: {
    title: 'VibeCode — Code Without Fear',
    description: 'The coding platform built for people who felt lost and were brave enough to try anyway.',
    url: 'https://vibecode.dev',
    siteName: 'VibeCode',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${syne.variable} ${dmMono.variable}`}>
        <head>
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <meta name="theme-color" content="#080810" />
        </head>
        <body className="bg-bg text-white antialiased">
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: '#11111e',
                color: '#f0f0f8',
                border: '1px solid rgba(255,255,255,0.07)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
              },
              success: {
                iconTheme: { primary: '#c6f135', secondary: '#080810' },
              },
            }}
          />
          {children}
        </body>
      </html>
    </ClerkProvider>
  )
}
