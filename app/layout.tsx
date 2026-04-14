import type { Metadata } from 'next'
import { Inter, Syne } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: '--font-sans' });
const syne = Syne({ subsets: ["latin"], variable: '--font-heading' });

export const metadata: Metadata = {
  title: 'Avinash Satalkar - Full Stack Developer & Data Science',
  description: 'Full Stack Developer from Pune, Maharashtra. Expert in Django, React, PostgreSQL, AWS, and Data Science.',
  keywords: 'Full Stack Developer, Django, React, Python, AWS, Data Science, Pune',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Avinash Satalkar - Full Stack Developer',
    description: 'Scalable web apps and data-driven solutions that make an impact.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="font-sans antialiased bg-slate-950 text-slate-50">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
