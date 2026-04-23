import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ 
  subsets: ['latin'],
  variable: '--font-geist-sans'
})

const geistMono = Geist_Mono({ 
  subsets: ['latin'],
  variable: '--font-geist-mono'
})

export const metadata: Metadata = {
  title: 'Jaivik Yadav | Full Stack Developer & AI Enthusiast',
  description: 'Portfolio of Jaivik Yadav - A passionate Full Stack Developer specializing in React, Node.js, AI/ML, and building innovative web applications.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'AI', 'Machine Learning', 'Web Developer', 'Portfolio'],
  authors: [{ name: 'Jaivik Yadav' }],
  openGraph: {
    title: 'Jaivik Yadav | Full Stack Developer',
    description: 'Building futuristic web experiences with modern technologies',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} bg-background dark`}>
      <body className="font-sans antialiased min-h-screen overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
