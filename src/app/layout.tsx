import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Móveis Fronteira',
  description: 'Exemplo de Server e Client Components no Next.js',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR">
      <body>
        <header>Móveis Fronteira</header>
        {children}
      </body>
    </html>
  )
}
