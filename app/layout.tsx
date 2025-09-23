import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'Drode - Revolutionary Healthcare Platform',
  description: 'Transform your healthcare experience with Drode. Advanced patient management, telemedicine, and AI-powered diagnostics in one comprehensive platform.',
  keywords: 'healthcare, telemedicine, patient management, AI diagnostics, medical platform',
  authors: [{ name: 'Drode Team' }],
  creator: 'Drode',
  publisher: 'Drode',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://drode.xyz'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Drode - Revolutionary Healthcare Platform',
    description: 'Transform your healthcare experience with Drode. Advanced patient management, telemedicine, and AI-powered diagnostics.',
    url: 'https://drode.xyz',
    siteName: 'Drode',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Drode Healthcare Platform',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Drode - Revolutionary Healthcare Platform',
    description: 'Transform your healthcare experience with Drode. Advanced patient management, telemedicine, and AI-powered diagnostics.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
