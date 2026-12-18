import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'
import Nav from '@/components/nav'
import skillIcons from '@/components/icons/skill-icons.svg'
import { ThemeProvider } from '@/components/theme-provider'
import { TooltipDismiss } from '@/components/ui/tooltip-dismiss'

const montserrat = Montserrat({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Bryn Deering',
  description: 'My digital portfolio'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html suppressHydrationWarning lang="en">
      <body className={montserrat.className}>
        <link rel="prefetch" href={skillIcons.src} as="image" />
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <Nav />
          <TooltipDismiss />
          <div className="text-foreground mx-auto w-[750px] max-w-full px-5 pt-28 pb-10">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
