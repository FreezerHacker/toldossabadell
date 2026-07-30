import './globals.css'

export const metadata = {
  metadataBase: new URL('https://umbralux-toldos.com'),
  title: 'Toldos en Sabadell | Umbralux — Fabricación e instalación a medida',
  description: 'Empresa de toldos en Sabadell con más de 20 años de experiencia. Toldos extensibles, cofre, pérgolas bioclimáticas y motorizados. Presupuesto gratis en 24h.',
  keywords: ['toldos sabadell', 'toldos en sabadell', 'instalacion toldos sabadell', 'pergolas sabadell', 'toldos motorizados sabadell'],
  authors: [{ name: 'Umbralux' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://umbralux-toldos.com',
    siteName: 'Umbralux',
    title: 'Toldos en Sabadell | Umbralux',
    description: 'Fabricación e instalación de toldos en Sabadell. Presupuesto gratis en 24h.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}