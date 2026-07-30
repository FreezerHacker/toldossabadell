'use client'

import { useState, useEffect } from 'react'
import Navbar from '../components/navbar'
import Footer from '../components/Footer'

const schemaLocalBusiness = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Umbralux',
  description: 'Empresa de toldos en Sabadell. Fabricación e instalación de toldos extensibles, cofre, pérgolas bioclimáticas y motorizados.',
  url: 'https://umbralux-toldos.com',
  telephone: '+34937000000',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Sabadell',
    addressRegion: 'Barcelona',
    addressCountry: 'ES',
  },
  areaServed: ['Sabadell', 'Vallès Occidental', 'Terrassa', 'Sant Cugat del Vallès'],
  serviceType: 'Instalación de toldos',
  priceRange: '€€',
}

const schemaFAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '¿Cuánto cuesta un toldo en Sabadell?',
      acceptedAnswer: { '@type': 'Answer', text: 'El precio de un toldo en Sabadell depende del tipo y las medidas. Un toldo extensible básico puede estar desde 350€ instalado. Los cofre motorizados desde 700€. Las pérgolas bioclimáticas desde 2.500€. Siempre con presupuesto cerrado y sin sorpresas.' },
    },
    {
      '@type': 'Question',
      name: '¿Cuánto tarda la instalación de un toldo?',
      acceptedAnswer: { '@type': 'Answer', text: 'La instalación de un toldo estándar se hace en 2-4 horas. El plazo de fabricación es de 10 a 15 días laborables desde que confirmas el pedido. En temporada alta puede alargarse algo más.' },
    },
    {
      '@type': 'Question',
      name: '¿Los toldos aguantan el viento?',
      acceptedAnswer: { '@type': 'Answer', text: 'Los toldos con sensor de viento se recogen automáticamente cuando detectan ráfagas fuertes. Para zonas muy expuestas recomendamos modelos con estructura reforzada o pérgolas bioclimáticas con lamas de aluminio.' },
    },
    {
      '@type': 'Question',
      name: '¿Qué diferencia hay entre toldo cofre y extensible?',
      acceptedAnswer: { '@type': 'Answer', text: 'El toldo cofre guarda la lona en una carcasa de aluminio cuando está recogido, protegiéndola de la lluvia, el polvo y el sol. El extensible queda expuesto cuando se recoge. El cofre dura más y da mejor acabado estético, aunque su precio es algo mayor.' },
    },
    {
      '@type': 'Question',
      name: '¿Hacéis mantenimiento de toldos existentes?',
      acceptedAnswer: { '@type': 'Answer', text: 'Sí. Reparamos y mantenemos toldos de cualquier marca. Cambio de lona, revisión de mecanismos, reparación de brazos y motorización. Llámanos y te decimos si vale la pena repararlo o es mejor cambiarlo.' },
    },
  ],
}

const tiposToldo = [
  {
    titulo: 'Toldos extensibles',
    desc: 'La solución más demandada para terrazas. Se recogen contra la fachada cuando no se usan. Disponibles con o sin cofre y con motorización opcional.',
    desde: '350€',
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    titulo: 'Toldos cofre',
    desc: 'La lona queda guardada en una carcasa de aluminio. Mayor durabilidad y mejor acabado estético. Ideal si buscas calidad y protección a largo plazo.',
    desde: '650€',
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/>
      </svg>
    ),
  },
  {
    titulo: 'Toldos punto recto',
    desc: 'Perfectos para ventanas y fachadas. Inclinación ajustable para graduar la sombra. Muy usados en balcones y pisos con orientación sur.',
    desde: '280€',
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 3h18v4H3z"/><path d="M5 7v14"/><path d="M19 7v14"/><path d="M5 14h14"/>
      </svg>
    ),
  },
  {
    titulo: 'Pérgolas bioclimáticas',
    desc: 'Lamas de aluminio orientables que se adaptan al clima. Abiertas dejan pasar la brisa, cerradas protegen del calor y la lluvia. Con LED integrado opcional.',
    desde: '2.500€',
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7"/><path d="M3 9v12h18V9"/><path d="M9 22V12h6v10"/>
      </svg>
    ),
  },
  {
    titulo: 'Toldos motorizados',
    desc: 'Control con mando a distancia, app móvil o domótica. Con sensor de viento se recogen automáticamente. Compatible con Alexa y Google Home.',
    desde: '550€',
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
      </svg>
    ),
  },
  {
    titulo: 'Toldos para hostelería',
    desc: 'Soluciones robustas para bares, restaurantes y terrazas comerciales. Materiales resistentes al uso intensivo y diseño personalizado con tu imagen de marca.',
    desde: '800€',
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
]

const pasos = [
  { num: '01', titulo: 'Visita sin compromiso', desc: 'Nos desplazamos a tu domicilio en Sabadell, tomamos medidas, evaluamos la fachada y te explicamos qué opciones tiene sentido para ti.' },
  { num: '02', titulo: 'Presupuesto en 24h', desc: 'Recibes un presupuesto cerrado y detallado. El precio que firmamos es el precio final. Sin costes ocultos ni sorpresas.' },
  { num: '03', titulo: 'Fabricación a medida', desc: 'Fabricamos tu toldo en nuestro taller con los materiales que hayas elegido. Plazo medio de 10 a 15 días laborables.' },
  { num: '04', titulo: 'Instalación y postventa', desc: 'Nuestro equipo instala el toldo y te explica el funcionamiento. Si algo falla después, llamas y venimos.' },
]

const faqs = [
  { q: '¿Cuánto cuesta un toldo en Sabadell?', a: 'El precio de un toldo en Sabadell depende del tipo y las medidas. Un toldo extensible básico puede estar desde 350€ instalado. Los cofre motorizados desde 700€. Las pérgolas bioclimáticas desde 2.500€. Siempre con presupuesto cerrado y sin sorpresas.' },
  { q: '¿Cuánto tarda la instalación de un toldo?', a: 'La instalación de un toldo estándar se hace en 2-4 horas. El plazo de fabricación es de 10 a 15 días laborables desde que confirmas el pedido. En temporada alta puede alargarse algo más.' },
  { q: '¿Los toldos aguantan el viento?', a: 'Los toldos con sensor de viento se recogen automáticamente cuando detectan ráfagas fuertes. Para zonas muy expuestas recomendamos modelos con estructura reforzada o pérgolas bioclimáticas con lamas de aluminio.' },
  { q: '¿Qué diferencia hay entre toldo cofre y extensible?', a: 'El toldo cofre guarda la lona en una carcasa de aluminio cuando está recogido, protegiéndola de la lluvia, el polvo y el sol. El extensible queda expuesto cuando se recoge. El cofre dura más y da mejor acabado estético, aunque su precio es algo mayor.' },
  { q: '¿Hacéis mantenimiento de toldos existentes?', a: 'Sí. Reparamos y mantenemos toldos de cualquier marca. Cambio de lona, revisión de mecanismos, reparación de brazos y motorización. Llámanos y te decimos si vale la pena repararlo o es mejor cambiarlo.' },
]

const seccionesContenido = [
  {
    id: 'toldos-terraza',
    imagen_lado: 'derecha',
    imagen_src: '/images/toldos-terraza-sabadell.webp',
    h2: 'Toldos para terraza en Sabadell',
    intro: 'Una terraza sin protección solar se convierte en un espacio inutilizable buena parte del año. Demasiado sol en verano, viento en primavera, y terminas usándola de tendedero cuando podría ser la mejor estancia de tu casa.',
    subtitulos: [
      {
        h3: 'Toldos de brazos extensibles',
        texto: 'Son los más instalados en terrazas y áticos de Sabadell. Se recogen completamente contra la fachada cuando no los necesitas y despliegan una sombra amplia cuando los abres. Si paseas por el Eixample o Ca n\'Alzamora ya los habrás visto en decenas de edificios.\n\nLa gracia está en que desaparecen cuando no los usas. Y con motorización más sensor de viento, se recogen solos si viene una racha fuerte. Ideal si sueles irte el fin de semana y no quieres preocuparte por el tiempo.',
      },
    ],
    img_alt: 'Toldos para terraza en Sabadell — Umbralux',
  },
  {
    id: 'toldos-ventanas',
    imagen_lado: 'izquierda',
    imagen_src: '/images/toldos-para-ventana-sabadell.webp',
    h2: 'Toldos para ventanas en Sabadell',
    intro: 'Una ventana orientada al sur o suroeste en pleno julio es una estufa. El aire acondicionado trabaja el doble y la factura sube. Un toldo bien colocado puede bajar la temperatura interior hasta 5 grados sin tocar el termostato.',
    subtitulos: [
      {
        h3: 'Toldos de punto recto',
        texto: 'Se instalan sobre la ventana con inclinación regulable para graduar la sombra según la hora del día. Funcionan especialmente bien en habitaciones y salones con vistas a la calle. La estructura es ligera pero aguanta bien: los brazos laterales mantienen la tensión de la lona y permiten bajarla casi en vertical si quieres más protección. Recogido, ocupa unos 20 centímetros contra la pared.',
      },
      {
        h3: 'Toldos capota',
        texto: 'Para fachadas donde no hay espacio para brazos extensibles, la capota es la solución. Diseño semicircular o recto que protege del sol y la lluvia sin comprometer la luz natural. Muy habitual en plantas bajas donde también aporta algo de privacidad sin tener que cerrar del todo.',
      },
    ],
    img_alt: 'Toldos para ventanas en Sabadell — Umbralux',
  },
  {
    id: 'pergolas',
    imagen_lado: 'derecha',
    imagen_src: '/images/pergolas-terrazas-sbd.webp',
    h2: 'Pérgolas para terraza en Sabadell',
    intro: 'Si tienes jardín, ático con terraza amplia o un local con zona exterior, las pérgolas son otro nivel de protección. Las instalamos mucho en chalés de la zona de Can Roqueta y en restaurantes que quieren aprovechar su terraza todo el año.',
    subtitulos: [
      {
        h3: 'Pérgolas bioclimáticas',
        texto: 'Lamas de aluminio orientables que se ajustan según el clima. Abiertas dejan pasar la luz y la brisa. Cerradas, frenan el calor y la lluvia. Algunas llevan desagüe integrado en los pilares para evacuar el agua sin que caiga sobre ti.\n\nPodemos instalarlas con iluminación LED, sensores de movimiento y calefactores para que el espacio sea cómodo incluso en meses frescos.',
      },
      {
        h3: 'Pérgolas con toldo enrollable',
        texto: 'Si la bioclimática se sale de presupuesto, esta es una muy buena alternativa. Estructura de aluminio fija con guías laterales por donde se desliza el toldo. Cuando lo recoges, la lona queda protegida dentro del cajón superior. Más económica que la bioclimática y igual de funcional para la mayoría de usos.',
      },
    ],
    img_alt: 'Pérgolas para terraza en Sabadell — Umbralux',
  },
  {
    id: 'toldos-motor',
    imagen_lado: 'izquierda',
    imagen_src: '/images/toldos-motorizados-sabadell.webp',
    h2: 'Toldos motorizados en Sabadell',
    intro: 'Motorizar un toldo ya no es un lujo. Es una decisión práctica que alarga la vida del toldo — porque se recoge solo cuando no hace falta — y que hace el día a día mucho más cómodo.',
    subtitulos: [
      {
        h3: 'Tipos de motorización que instalamos',
        texto: 'Motor cableado: el más fiable y económico a largo plazo. Necesita instalación eléctrica pero no requiere mantenimiento de batería. Lo recomendamos siempre que sea posible.\n\nMotor con batería solar: perfecto para toldos donde no llega el cable. El panel solar carga la batería y da autonomía para cientos de ciclos. Sin obra, sin cables a la vista.\n\nMotor con radiofrecuencia: funciona con mando a distancia o desde la app del móvil. Puedes centralizar varios toldos en un solo control. Compatible con Alexa, Google Home y sistemas de domótica.',
      },
    ],
    img_alt: 'Toldos motorizados en Sabadell — Umbralux',
  },
]

const galeriaImagenes = [
  { src: '/images/toldo-instalado-imagen-1.webp', alt: 'Toldo instalado en Sabadell — Umbralux proyecto 1' },
  { src: '/images/toldo-instalado-imagen-2.webp', alt: 'Toldo instalado en Sabadell — Umbralux proyecto 2' },
  { src: '/images/toldo-instalado-imagen-3.webp', alt: 'Toldo instalado en Sabadell — Umbralux proyecto 3' },
  { src: '/images/toldo-instalado-imagen-4.webp', alt: 'Toldo instalado en Sabadell — Umbralux proyecto 4' },
  { src: '/images/toldo-instalado-imagen-5.webp', alt: 'Toldo instalado en Sabadell — Umbralux proyecto 5' },
  { src: '/images/toldo-instalado-imagen-6.webp', alt: 'Toldo instalado en Sabadell — Umbralux proyecto 6' },
]

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ nombre: '', telefono: '', email: '', tipo: '', mensaje: '', privacidad: false })
  const [estado, setEstado] = useState('idle')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.privacidad) return
    setEstado('enviando')
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setEstado(res.ok ? 'ok' : 'error')
      if (res.ok) setForm({ nombre: '', telefono: '', email: '', tipo: '', mensaje: '', privacidad: false })
    } catch {
      setEstado('error')
    }
  }

  const navLinks = [
    { href: '#toldos', label: 'Toldos' },
    { href: '#proceso', label: 'Cómo funciona' },
    { href: '#faq', label: 'FAQ' },
    { href: '#presupuesto', label: 'Contacto' },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaLocalBusiness) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />

      <style suppressHydrationWarning>{`
        .nav-link { transition: color 0.2s; }
        .nav-link:hover { color: var(--acento) !important; }
        .tipo-card { transition: all 0.3s ease; }
        .tipo-card:hover { border-color: var(--azul) !important; transform: translateY(-5px); box-shadow: 0 12px 32px rgba(26,58,92,0.1); }
        .paso-card:hover { border-color: var(--acento) !important; }
        .diferencial-card:hover { border-color: var(--azul) !important; box-shadow: 0 4px 16px rgba(26,58,92,0.08); }
        .footer-link:hover { color: var(--acento) !important; }
        .galeria-img { transition: transform 0.4s ease; }
        .galeria-img:hover { transform: scale(1.04); }
        @media (min-width: 768px) { .md-flex { display: flex !important; } .md-hidden { display: none !important; } }
        @media (min-width: 900px) { .hero-grid { grid-template-columns: 55% 45% !important; } .form-grid { grid-template-columns: 1fr 1.3fr !important; } }
        @media (max-width: 480px) { .form-row { grid-template-columns: 1fr !important; } }
        .contenido-grid { display: grid; grid-template-columns: 1fr; gap: 40px; align-items: center; }
        @media (min-width: 768px) { .contenido-grid { grid-template-columns: 1fr 1fr; gap: 64px; } }
        .contenido-img { width: 100%; aspect-ratio: 4/3; border-radius: 16px; overflow: hidden; border: 1px solid var(--borde); }
        .contenido-h2 { font-family: 'Inter', sans-serif; font-size: clamp(1.6rem, 3.5vw, 2.2rem); font-weight: 800; color: var(--azul); margin-bottom: 16px; letter-spacing: -0.02em; line-height: 1.15; }
        .contenido-h3 { font-family: 'Inter', sans-serif; font-size: clamp(1.1rem, 2.5vw, 1.3rem); font-weight: 700; color: var(--azul-medio); margin-top: 24px; margin-bottom: 10px; letter-spacing: -0.01em; }
        .contenido-p { font-family: 'Inter', sans-serif; font-size: 0.93rem; color: var(--texto-medio); line-height: 1.8; margin-bottom: 12px; }
      `}</style>

      {/* ─── NAVBAR ─── */}
      <Navbar />

      <main>

        {/* ─── HERO ─── */}
        <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(135deg, var(--azul) 0%, var(--azul-medio) 100%)', padding: '100px 20px 60px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '600px', height: '600px', background: 'rgba(255,255,255,0.04)', borderRadius: '50%', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: '-150px', left: '-80px', width: '400px', height: '400px', background: 'rgba(232,160,32,0.08)', borderRadius: '50%', pointerEvents: 'none' }} />

          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px', alignItems: 'center' }} className="hero-grid">
              <div style={{ maxWidth: '680px' }}>
                <div className="tag anim-1" style={{ marginBottom: '20px', color: 'var(--acento)' }}>
                  Toldos en Sabadell · Fabricación propia · 20 años de experiencia
                </div>
                <h1 className="anim-2" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(2.4rem, 6vw, 4.2rem)', fontWeight: '900', lineHeight: '1.06', marginBottom: '24px', color: '#fff', letterSpacing: '-0.03em' }}>
                  Toldos en Sabadell{' '}
                  <span style={{ color: 'var(--acento)' }}>que duran de verdad</span>
                </h1>
                <p className="anim-3" style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1rem, 2vw, 1.1rem)', color: 'rgba(255,255,255,0.8)', lineHeight: '1.75', marginBottom: '36px' }}>
                  Fabricamos e instalamos toldos a medida en Sabadell y el Vallès. Presupuesto gratis en 24h, precio cerrado y garantía de 2 años en materiales e instalación.
                </p>
                <div className="anim-4" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '48px' }}>
                  <a href="tel:+34937000000" className="btn-primary" style={{ fontSize: 'clamp(0.85rem, 2vw, 0.95rem)' }}>📞 Llamar ahora</a>
                  <a href="#presupuesto" className="btn-white" style={{ fontSize: 'clamp(0.85rem, 2vw, 0.95rem)' }}>Pedir presupuesto gratis</a>
                </div>
                <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                  {[{ num: '+20', label: 'años en Sabadell' }, { num: '+800', label: 'toldos instalados' }, { num: '2 años', label: 'de garantía' }].map(s => (
                    <div key={s.label}>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: '900', color: 'var(--acento)', lineHeight: '1' }}>{s.num}</p>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', marginTop: '4px' }}>{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Imagen hero */}
              <div>
                <div style={{ width: '100%', aspectRatio: '4/3', borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                  <img
                    src="/images/toldos-en-sabadell.webp"
                    alt="Toldos en Sabadell — Umbralux fabricación e instalación"
                    width={800}
                    height={600}
                    loading="eager"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── TICKER MARCAS ─── */}
        <section style={{ background: 'var(--azul)', padding: '20px 0', overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="ticker-track">
            {['Gaviota', 'Llaza', 'Somfy', 'Recasens', 'Corradi', 'Weinor', 'Markilux', 'Gaviota', 'Llaza', 'Somfy', 'Recasens', 'Corradi', 'Weinor', 'Markilux'].map((marca, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '48px', padding: '0 48px', whiteSpace: 'nowrap' }}>
                <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: '700', fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{marca}</span>
                <span style={{ color: 'rgba(232,160,32,0.4)', fontSize: '1rem' }}>✦</span>
              </div>
            ))}
          </div>
        </section>

        {/* ─── INTRO ─── */}
        <section className="section" style={{ background: 'var(--fondo)' }}>
          <div className="container">
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div>
                <div className="tag" style={{ marginBottom: '14px' }}>Por qué Umbralux</div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: '800', marginBottom: '20px' }}>
                  Fabricación propia en Sabadell. Sin intermediarios.
                </h2>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.95rem', color: 'var(--texto-medio)', lineHeight: '1.8', marginBottom: '16px' }}>
                  Cada toldo que instalamos lo fabricamos nosotros mismos. Eso nos permite controlar la calidad desde el primer paso, hacer medidas especiales que otros rechazan y responder rápido si algo falla.
                </p>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.95rem', color: 'var(--texto-medio)', lineHeight: '1.8', marginBottom: '32px' }}>
                  Llevamos más de 20 años instalando toldos en Sabadell, Terrassa, Sant Cugat y toda la comarca del Vallès. Aquí no somos nuevos ni de paso.
                </p>
                <a href="#presupuesto" className="btn-primary">Pedir presupuesto gratis</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {[
                  { icon: '🏭', titulo: 'Fabricación propia', desc: 'Taller propio en Sabadell. Medidas a demanda, sin límites de formato.' },
                  { icon: '🔧', titulo: 'Instalación sin subcontratas', desc: 'El mismo equipo que fabrica es el que instala. Cero intermediarios.' },
                  { icon: '📋', titulo: 'Precio cerrado', desc: 'El presupuesto que firmas es lo que pagas. Sin añadidos de última hora.' },
                  { icon: '⭐', titulo: 'Garantía 2 años', desc: 'Garantía por escrito en materiales e instalación. Si algo falla, venimos.' },
                ].map(d => (
                  <div key={d.titulo} className="diferencial-card" style={{ display: 'flex', gap: '16px', padding: '18px 20px', background: '#fff', borderRadius: '12px', border: '1.5px solid var(--borde)', transition: 'border-color 0.2s, box-shadow 0.2s' }}>
                    <span style={{ fontSize: '1.3rem', flexShrink: 0, marginTop: '2px' }}>{d.icon}</span>
                    <div>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: '700', fontSize: '0.9rem', color: 'var(--azul)', marginBottom: '4px' }}>{d.titulo}</p>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.82rem', color: 'var(--texto-suave)', lineHeight: '1.6' }}>{d.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── TIPOS DE TOLDO ─── */}
        <section className="section" id="toldos">
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div className="tag" style={{ marginBottom: '14px', justifyContent: 'center' }}>Nuestros productos</div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: '800', marginBottom: '14px' }}>Todo tipo de toldos en Sabadell</h2>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.95rem', color: 'var(--texto-suave)', maxWidth: '520px', margin: '0 auto' }}>
                Desde el toldo más sencillo hasta pérgolas bioclimáticas con domótica. Fabricamos a medida para cualquier espacio.
              </p>
            </div>
            <div className="grid-3">
              {tiposToldo.map(t => (
                <div key={t.titulo} className="tipo-card" style={{ background: '#fff', border: '1.5px solid var(--borde)', borderRadius: '16px', padding: '28px', cursor: 'default' }}>
                  <div style={{ width: '52px', height: '52px', background: 'var(--azul-claro)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--azul)', marginBottom: '18px' }}>
                    {t.svg}
                  </div>
                  <h3 style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', fontWeight: '700', color: 'var(--azul)', marginBottom: '8px' }}>{t.titulo}</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', color: 'var(--texto-suave)', lineHeight: '1.7', marginBottom: '16px' }}>{t.desc}</p>
                  <span className="badge-precio">Desde {t.desde} instalado</span>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <a href="#presupuesto" className="btn-primary" style={{ fontSize: '0.95rem' }}>Pedir presupuesto sin compromiso →</a>
            </div>
          </div>
        </section>

        {/* ─── SECCIONES CONTENIDO DOS COLUMNAS ─── */}
        {seccionesContenido.map((s, idx) => (
          <section key={s.id} id={s.id} className="section" style={{ background: idx % 2 === 0 ? 'var(--fondo)' : '#fff' }}>
            <div className="container">
              <div className="contenido-grid">

                {s.imagen_lado === 'izquierda' && (
                  <div className="contenido-img">
                    <img
                      src={s.imagen_src}
                      alt={s.img_alt}
                      width={800}
                      height={600}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                    />
                  </div>
                )}

                <div>
                  <h2 className="contenido-h2">{s.h2}</h2>
                  <p className="contenido-p">{s.intro}</p>
                  {s.subtitulos.map(sub => (
                    <div key={sub.h3}>
                      <h3 className="contenido-h3">{sub.h3}</h3>
                      {sub.texto.split('\n\n').map((parrafo, i) => (
                        <p key={i} className="contenido-p">{parrafo}</p>
                      ))}
                    </div>
                  ))}
                  <div style={{ marginTop: '24px' }}>
                    <a href="#presupuesto" className="btn-primary" style={{ fontSize: '0.88rem', padding: '12px 24px' }}>
                      Pedir presupuesto gratis →
                    </a>
                  </div>
                </div>

                {s.imagen_lado === 'derecha' && (
                  <div className="contenido-img">
                    <img
                      src={s.imagen_src}
                      alt={s.img_alt}
                      width={800}
                      height={600}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                    />
                  </div>
                )}

              </div>
            </div>
          </section>
        ))}

        {/* ─── GALERÍA ─── */}
        <section className="section" style={{ background: 'var(--fondo)' }}>
          <div className="container">
            <div style={{ marginBottom: '48px' }}>
              <div className="tag" style={{ marginBottom: '14px' }}>Nuestros trabajos</div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800' }}>Toldos instalados en Sabadell</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
              {galeriaImagenes.map((img, i) => (
                <div key={i} style={{ aspectRatio: '4/3', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--borde)' }}>
                  <img
                    src={img.src}
                    alt={img.alt}
                    width={640}
                    height={480}
                    loading="lazy"
                    className="galeria-img"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── PROCESO ─── */}
        <section className="section" id="proceso" style={{ background: 'var(--azul)' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <div className="tag" style={{ marginBottom: '14px', justifyContent: 'center', color: 'var(--acento)' }}>Cómo trabajamos</div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: '800', color: '#fff' }}>Tu toldo listo en 4 pasos</h2>
            </div>
            <div className="grid-4">
              {pasos.map(p => (
                <div key={p.num} className="paso-card" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '28px 24px', transition: 'border-color 0.3s ease' }}>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '2.8rem', fontWeight: '900', color: 'rgba(232,160,32,0.2)', lineHeight: '1', marginBottom: '16px' }}>{p.num}</p>
                  <h3 style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.95rem', fontWeight: '700', color: '#fff', marginBottom: '10px' }}>{p.titulo}</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)', lineHeight: '1.7' }}>{p.desc}</p>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '48px' }}>
              <a href="#presupuesto" className="btn-primary">Empezar ahora →</a>
            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section className="section" id="faq">
          <div className="container">
            <div style={{ maxWidth: '760px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '56px' }}>
                <div className="tag" style={{ marginBottom: '14px', justifyContent: 'center' }}>Preguntas frecuentes</div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800' }}>Todo lo que necesitas saber sobre toldos en Sabadell</h2>
              </div>
              {faqs.map((f, i) => (
                <div key={i} className="faq-item">
                  <h3 style={{ fontFamily: 'Inter, sans-serif', fontSize: 'clamp(0.875rem, 2vw, 0.95rem)', fontWeight: '700', color: 'var(--azul)', marginBottom: '10px' }}>{f.q}</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'var(--texto-suave)', lineHeight: '1.75' }}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FORMULARIO ─── */}
        <section className="section" id="presupuesto" style={{ background: 'var(--fondo)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '56px', alignItems: 'start' }} className="form-grid">
              <div>
                <div className="tag" style={{ marginBottom: '14px' }}>Presupuesto gratis</div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', fontWeight: '800', marginBottom: '16px' }}>¿Cuánto cuesta un toldo en Sabadell?</h2>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.95rem', color: 'var(--texto-medio)', lineHeight: '1.8', marginBottom: '32px' }}>
                  Cuéntanos qué necesitas y te llamamos en menos de 24 horas con una valoración real. Visita gratuita a domicilio, sin compromiso.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                  {[
                    { icon: '📞', label: 'Teléfono', value: '937 000 000', href: 'tel:+34937000000' },
                    { icon: '📍', label: 'Zona de trabajo', value: 'Sabadell y Vallès Occidental', href: null },
                    { icon: '⏰', label: 'Horario', value: 'Lun–Vie: 8:00–18:00 · Sáb: 9:00–13:00', href: null },
                  ].map(item => (
                    <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 20px', background: '#fff', borderRadius: '12px', border: '1.5px solid var(--borde)' }}>
                      <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{item.icon}</span>
                      <div>
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', fontWeight: '700', color: 'var(--texto-suave)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '2px' }}>{item.label}</p>
                        {item.href
                          ? <a href={item.href} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', fontWeight: '700', color: 'var(--azul)', textDecoration: 'none' }}>{item.value}</a>
                          : <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: '600', color: 'var(--texto)' }}>{item.value}</p>
                        }
                      </div>
                    </div>
                  ))}
                </div>
                <a href="tel:+34937000000" className="btn-primary" style={{ width: '100%', fontSize: '1rem', padding: '16px' }}>📞 Llamar ahora — 937 000 000</a>
              </div>

              <div style={{ background: '#fff', borderRadius: '20px', padding: 'clamp(24px, 5vw, 44px)', border: '1.5px solid var(--borde)', boxShadow: '0 4px 24px rgba(26,58,92,0.07)' }}>
                {estado === 'ok' ? (
                  <div style={{ textAlign: 'center', padding: '48px 0' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: '20px' }}>✅</div>
                    <h3 style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.4rem', fontWeight: '800', color: 'var(--azul)', marginBottom: '12px' }}>¡Solicitud recibida!</h3>
                    <p style={{ fontFamily: 'Inter, sans-serif', color: 'var(--texto-medio)', lineHeight: '1.7', fontSize: '0.9rem', marginBottom: '24px' }}>
                      Te llamamos en menos de 24 horas. Si necesitas respuesta urgente llámanos al{' '}
                      <a href="tel:+34937000000" style={{ color: 'var(--azul)', fontWeight: '700' }}>937 000 000</a>.
                    </p>
                    <button onClick={() => setEstado('idle')} className="btn-secondary" style={{ fontFamily: 'Inter, sans-serif' }}>Enviar otra consulta</button>
                  </div>
                ) : (
                  <>
                    <h3 style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.15rem', fontWeight: '800', color: 'var(--azul)', marginBottom: '24px' }}>Solicita tu presupuesto gratis</h3>
                    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }} className="form-row">
                        <div>
                          <label className="label-field">Nombre *</label>
                          <input type="text" name="nombre" value={form.nombre} onChange={handleChange} required placeholder="Tu nombre" className="input-field" />
                        </div>
                        <div>
                          <label className="label-field">Teléfono *</label>
                          <input type="tel" name="telefono" value={form.telefono} onChange={handleChange} required placeholder="600 000 000" className="input-field" />
                        </div>
                      </div>
                      <div>
                        <label className="label-field">Email</label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="tu@email.com" className="input-field" />
                      </div>
                      <div>
                        <label className="label-field">¿Qué tipo de toldo te interesa?</label>
                        <select name="tipo" value={form.tipo} onChange={handleChange} className="input-field" style={{ cursor: 'pointer' }}>
                          <option value="">Selecciona una opción</option>
                          <option value="extensible">Toldo extensible</option>
                          <option value="cofre">Toldo cofre</option>
                          <option value="punto-recto">Toldo punto recto</option>
                          <option value="pergola">Pérgola bioclimática</option>
                          <option value="motorizado">Toldo motorizado</option>
                          <option value="hosteleria">Toldo para hostelería</option>
                          <option value="no-se">No sé, necesito asesoramiento</option>
                        </select>
                      </div>
                      <div>
                        <label className="label-field">Cuéntanos dónde y para qué espacio</label>
                        <textarea name="mensaje" value={form.mensaje} onChange={handleChange} placeholder="Terraza, balcón, jardín, tamaño aproximado, barrio de Sabadell..." rows={4} className="input-field" style={{ resize: 'vertical' }} />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <input type="checkbox" name="privacidad" id="privacidad" checked={form.privacidad} onChange={handleChange} required style={{ marginTop: '3px', accentColor: 'var(--azul)', flexShrink: 0, width: '16px', height: '16px' }} />
                        <label htmlFor="privacidad" style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', color: 'var(--texto-suave)', lineHeight: '1.5', cursor: 'pointer' }}>
                          He leído y acepto la <a href="#" style={{ color: 'var(--azul)', textDecoration: 'underline' }}>política de privacidad</a>. Mis datos serán usados para gestionar mi solicitud.
                        </label>
                      </div>
                      {estado === 'error' && (
                        <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', padding: '12px 16px' }}>
                          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.85rem', color: '#dc2626' }}>
                            Ha habido un error. Llámanos al <a href="tel:+34937000000" style={{ color: 'var(--azul)', fontWeight: '700' }}>937 000 000</a>.
                          </p>
                        </div>
                      )}
                      <button type="submit" disabled={estado === 'enviando' || !form.privacidad} className="btn-primary" style={{ width: '100%', padding: '16px', fontSize: '0.95rem', opacity: estado === 'enviando' || !form.privacidad ? 0.6 : 1, cursor: estado === 'enviando' || !form.privacidad ? 'not-allowed' : 'pointer' }}>
                        {estado === 'enviando' ? 'Enviando...' : '📩 Solicitar presupuesto gratis'}
                      </button>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.72rem', color: 'var(--texto-suave)', textAlign: 'center' }}>Respondemos en menos de 24h · Sin spam · Sin compromiso</p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ─── FOOTER ─── */}
      <Footer />
    </>
  )
}