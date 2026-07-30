'use client'

import { useState, useEffect } from 'react'

const toldos = [
  { href: '/toldos-terraza', label: 'Toldos para terraza' },
  { href: '/toldos-balcones-y-ventanas', label: 'Toldos para balcones y ventanas' },
  { href: '/pergolas', label: 'Pérgolas' },
  { href: '/toldos-motorizados', label: 'Toldos motorizados' },
]

const links = [
  { href: '/#proceso', label: 'Cómo funciona' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/sobre-nosotros', label: 'Sobre nosotros' },
  { href: '/contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toldosOpen, setToldosOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.position = 'fixed'
      document.body.style.width = '100%'
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.position = ''
      document.body.style.width = ''
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.position = ''
      document.body.style.width = ''
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <style suppressHydrationWarning>{`
        .ulx-link { transition: color 0.2s ease; font-family: 'Montserrat', sans-serif; }
        .ulx-link:hover { color: #e8a020 !important; }

        .ulx-drop {
          position: absolute; top: calc(100% + 10px); left: 50%;
          transform: translateX(-50%);
          background: #fff; border: 1px solid #e2e8ee;
          border-radius: 4px; padding: 7px;
          box-shadow: 0 14px 40px rgba(14,36,56,0.14);
          min-width: 268px; z-index: 200;
          opacity: 0; visibility: hidden; pointer-events: none;
          transition: opacity 0.18s ease, visibility 0s 0.18s;
        }
        .ulx-drop::before {
          content: ''; position: absolute; top: -10px; left: 0; right: 0; height: 10px;
        }
        .ulx-drop-wrap:hover .ulx-drop {
          opacity: 1; visibility: visible; pointer-events: auto;
          transition: opacity 0.18s ease, visibility 0s 0s;
        }
        .ulx-drop-item {
          display: block; padding: 11px 14px; border-radius: 3px;
          text-decoration: none; color: #4a5c6d;
          font-size: 0.85rem; font-weight: 500;
          font-family: 'Montserrat', sans-serif;
          transition: all 0.15s ease;
        }
        .ulx-drop-item:hover { background: #faf7f2; color: #0e2438; padding-left: 18px; }

        @media (min-width: 940px) {
          .ulx-desktop { display: flex !important; }
          .ulx-burger { display: none !important; }
        }
      `}</style>

      {/* HEADER */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 1000,
        background: '#ffffff',
        backdropFilter: menuOpen ? 'none' : 'blur(14px)',
        WebkitBackdropFilter: menuOpen ? 'none' : 'blur(14px)',
        borderBottom: scrolled ? '1px solid #e2e8ee' : '1px solid #eef2f6',
        boxShadow: scrolled ? '0 2px 14px rgba(14,36,56,0.06)' : 'none',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 22px', height: '72px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>

          {/* Logo */}
          <a href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', flexShrink: 0 }}>
            <img
              src="/images/umbralux-toldos-logo.webp"
              alt="Umbralux — Toldos en Sabadell"
              width={170}
              height={44}
              style={{ height: '44px', width: 'auto', display: 'block' }}
            />
          </a>

          {/* Links desktop */}
          <nav style={{ display: 'none', alignItems: 'center', gap: '4px' }} className="ulx-desktop">

            <div style={{ position: 'relative' }} className="ulx-drop-wrap">
              <button className="ulx-link" style={{
                fontSize: '0.875rem', fontWeight: '500', color: '#4a5c6d',
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '5px',
                padding: '9px 13px',
                fontFamily: "'Montserrat', sans-serif",
              }}>
                Toldos
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </button>
              <div className="ulx-drop">
                {toldos.map(item => (
                  <a key={item.href} href={item.href} className="ulx-drop-item">{item.label}</a>
                ))}
              </div>
            </div>

            {links.map(l => (
              <a key={l.href} href={l.href} className="ulx-link" style={{
                fontSize: '0.875rem', fontWeight: '500', color: '#4a5c6d',
                textDecoration: 'none', padding: '9px 13px',
                fontFamily: "'Montserrat', sans-serif", whiteSpace: 'nowrap',
              }}>
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA desktop */}
          <div style={{ display: 'none', alignItems: 'center', gap: '18px' }} className="ulx-desktop">
            <a href="tel:+34937000000" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              fontFamily: "'Montserrat', sans-serif", fontSize: '0.95rem', fontWeight: '700',
              color: '#14232f', textDecoration: 'none', whiteSpace: 'nowrap',
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d94f2b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              937 000 000
            </a>
            <a href="/contacto" style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              background: '#e8a020', color: '#fff',
              fontFamily: "'Montserrat', sans-serif", fontWeight: '700',
              fontSize: '0.85rem', padding: '12px 24px', borderRadius: '4px',
              textDecoration: 'none', transition: 'background 0.2s ease', whiteSpace: 'nowrap',
            }}
              onMouseEnter={e => (e.currentTarget.style.background = '#c9871a')}
              onMouseLeave={e => (e.currentTarget.style.background = '#e8a020')}
            >
              Presupuesto gratis
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="ulx-burger"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', display: 'flex', flexDirection: 'column', gap: '5px' }}
          >
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: 'block', width: '23px', height: '2px',
                background: '#14232f', borderRadius: '2px', transition: 'all 0.3s ease',
                transform: menuOpen ? (i === 0 ? 'rotate(45deg) translate(5px, 5px)' : i === 2 ? 'rotate(-45deg) translate(5px, -5px)' : 'none') : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </button>
        </div>
      </header>

      {/* MENÚ MÓVIL — fuera del header: wrapper fixed sin padding + inner con padding */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: '#fff',
          zIndex: 1001,
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
        }}>
          <div style={{
            padding: '92px 24px 40px',
            minHeight: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar menú"
              style={{
                position: 'fixed', top: '26px', right: '24px',
                background: 'none', border: 'none', cursor: 'pointer',
                fontSize: '1.5rem', color: '#14232f', lineHeight: 1, zIndex: 1002,
                fontFamily: "'Montserrat', sans-serif",
              }}
            >
              ✕
            </button>

            {/* Toldos acordeón */}
            <div style={{ borderBottom: '1px solid #e2e8ee' }}>
              <button
                onClick={() => setToldosOpen(!toldosOpen)}
                style={{
                  width: '100%', background: 'none', border: 'none', cursor: 'pointer',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '19px 0', textAlign: 'left',
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '1.15rem', fontWeight: '700', color: '#14232f',
                }}
              >
                Toldos
                <span style={{ display: 'inline-block', fontSize: '1.3rem', color: '#e8a020', transition: 'transform 0.25s ease', transform: toldosOpen ? 'rotate(45deg)' : 'none', lineHeight: 1 }}>+</span>
              </button>
              {toldosOpen && (
                <div style={{ paddingBottom: '14px' }}>
                  {toldos.map(item => (
                    <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} style={{
                      display: 'block', padding: '11px 0 11px 16px',
                      fontFamily: "'Montserrat', sans-serif", fontSize: '0.95rem',
                      fontWeight: '500', color: '#4a5c6d', textDecoration: 'none',
                      borderLeft: '2px solid #e8a020', marginBottom: '2px',
                    }}>
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{
                padding: '19px 0', borderBottom: '1px solid #e2e8ee',
                fontFamily: "'Montserrat', sans-serif", fontSize: '1.15rem',
                fontWeight: '700', color: '#14232f', textDecoration: 'none',
              }}>
                {l.label}
              </a>
            ))}

            <div style={{ marginTop: '34px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="tel:+34937000000" style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '9px',
                background: 'transparent', color: '#14232f',
                fontFamily: "'Montserrat', sans-serif", fontWeight: '700', fontSize: '1rem',
                padding: '15px', borderRadius: '4px', border: '1.5px solid #e2e8ee', textDecoration: 'none',
              }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d94f2b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                937 000 000
              </a>
              <a href="/contacto" onClick={() => setMenuOpen(false)} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: '#e8a020', color: '#fff',
                fontFamily: "'Montserrat', sans-serif", fontWeight: '700', fontSize: '1rem',
                padding: '16px', borderRadius: '4px', textDecoration: 'none',
              }}>
                Presupuesto gratis
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}