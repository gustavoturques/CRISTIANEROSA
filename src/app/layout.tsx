import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

import { Analytics } from '@/components/analytics/Analytics'
import { CookieConsent } from '@/components/layout/CookieConsent'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { StickyMobileBar } from '@/components/layout/StickyMobileBar'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { siteConfig } from '@/data/site-config'
import { localBusinessSchema, personSchema } from '@/lib/schema'

/* Fontes servidas pelo próprio domínio, com display swap. */
const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-display',
  display: 'swap',
})

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Estética Avançada e Cosmetologia`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  keywords: [
    'estética avançada',
    'cosmetologia',
    'protocolos personalizados',
    'avaliação estética',
    'mentoria em estética',
    'cursos de estética',
    'Cristiane Rosa',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Estética Avançada e Cosmetologia`,
    description: siteConfig.description,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | Estética Avançada e Cosmetologia`,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export const viewport: Viewport = {
  themeColor: '#FDFAF7',
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>
        {/* Atalho para quem navega por teclado */}
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-pill focus:bg-umber focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
        >
          Ir para o conteúdo principal
        </a>

        <Header />

        {/* O padding inferior reserva espaço para a barra fixa do mobile,
            garantindo que ela nunca cubra o conteúdo nem o rodapé. */}
        <div className="pb-[var(--mobile-bar-height)] lg:pb-0">
          <main id="conteudo">{children}</main>
          <Footer />
        </div>

        <StickyMobileBar />
        <WhatsAppButton />
        <CookieConsent />
        <Analytics />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }}
        />
      </body>
    </html>
  )
}
