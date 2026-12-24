import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { LanguageProvider } from '@/context/language-context'
import './globals.css'

export const metadata: Metadata = {
  title: 'Abel Jesugo Dotonou | Full-Stack Developer & QA Tester',
  description: 'Développeur Full-Stack (Next.js, TypeScript, Python/Django), Testeur QA certifié et spécialiste intégration Mobile Money basé au Bénin.',
  openGraph: {
    title: 'Abel Jesugo Dotonou | Full-Stack Developer & QA Tester',
    description: 'FinTech Web Apps, Mobile Money REST APIs & Production QA Engineering.',
    url: 'https://portofolio-mxxn.vercel.app',
    siteName: 'Abel Dotonou Portfolio',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <LanguageProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Analytics />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
