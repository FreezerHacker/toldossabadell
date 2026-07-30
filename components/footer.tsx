'use client'

const enlaces = [
  { href: '/toldos-terraza', label: 'Toldos para terraza' },
  { href: '/toldos-balcones-y-ventanas', label: 'Toldos para ventanas y balcones' },
  { href: '/pergolas', label: 'Pérgolas' },
  { href: '/toldos-motorizados', label: 'Toldos motorizados' },
  { href: '/sobre-nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
]

export default function Footer() {
  return (
    <>
      <style suppressHydrationWarning>{`
        .ulx-foot { background: #0a1a2a; padding: 38px 0 26px; font-family: 'Montserrat', sans-serif; }
        .ulx-foot-wrap { max-width: 1140px; margin: 0 auto; padding: 0 22px; }
        @media (min-width: 768px) { .ulx-foot-wrap { padding: 0 40px; } }

        .ulx-foot-top {
          display: flex; flex-direction: column;
          gap: 26px; align-items: flex-start; justify-content: space-between;
        }
        @media (min-width: 980px) {
          .ulx-foot-top { flex-direction: row; align-items: center; gap: 24px; }
        }

        .ulx-foot-nav { display: flex; gap: 12px 22px; flex-wrap: wrap; }
        .ulx-foot-nav a {
          font-size: 0.8rem; color: rgba(255,255,255,0.45);
          text-decoration: none; font-weight: 300;
          transition: color 0.2s ease;
        }
        .ulx-foot-nav a:hover { color: rgba(255,255,255,0.9); }

        .ulx-foot-bottom {
          border-top: 1px solid rgba(255,255,255,0.07);
          margin-top: 26px; padding-top: 18px;
          display: flex; flex-direction: column; gap: 12px;
          justify-content: space-between; align-items: flex-start;
        }
        @media (min-width: 620px) {
          .ulx-foot-bottom { flex-direction: row; align-items: center; }
        }
        .ulx-foot-legal a {
          font-size: 0.72rem; color: rgba(255,255,255,0.25);
          text-decoration: none; transition: color 0.2s ease;
        }
        .ulx-foot-legal a:hover { color: rgba(255,255,255,0.6); }
      `}</style>

      <footer className="ulx-foot">
        <div className="ulx-foot-wrap">

          <div className="ulx-foot-top">

            {/* Marca y dirección */}
            <div style={{ flexShrink: 0 }}>
              <p style={{ fontWeight: '800', fontSize: '0.95rem', color: '#fff', marginBottom: '3px', letterSpacing: '-0.01em' }}>
                Umbralux
              </p>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)', fontWeight: '300' }}>
                Carrer de Sant Pau, 42 · 08201 Sabadell
              </p>
            </div>

            {/* Enlaces */}
            <nav className="ulx-foot-nav">
              {enlaces.map((e) => (
                <a key={e.href} href={e.href}>{e.label}</a>
              ))}
            </nav>

            {/* Teléfono */}
            <a href="tel:+34937000000" style={{
              fontSize: '0.9rem', fontWeight: '700', color: '#e8a020',
              textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0,
            }}>
              937 000 000
            </a>

          </div>

          <div className="ulx-foot-bottom">
            <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.25)', fontWeight: '300' }}>
              © {new Date().getFullYear()} Umbralux · Toldos en Sabadell
            </p>
            <div className="ulx-foot-legal" style={{ display: 'flex', gap: '18px' }}>
              <a href="/aviso-legal">Aviso legal</a>
              <a href="/politica-privacidad">Privacidad</a>
            </div>
          </div>

        </div>
      </footer>
    </>
  )
}