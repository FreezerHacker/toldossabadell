import type { Metadata } from 'next'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export const metadata: Metadata = {
  title: 'Sobre nosotros | Umbralux · Toldos en Sabadell desde 2004',
  description: 'Taller propio de toldos en Sabadell desde 2004. Más de 800 instalaciones en el Vallès Occidental, equipo propio e instaladores autorizados Somfy.',
  alternates: { canonical: 'https://toldossabadell.es/sobre-nosotros' },
}

const schemaOrg = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://toldossabadell.es',
  name: 'Umbralux',
  foundingDate: '2004',
  description: 'Taller propio de fabricación e instalación de toldos, pérgolas y protección solar en Sabadell y el Vallès Occidental.',
  url: 'https://toldossabadell.es',
  telephone: '+34937000000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Carrer de Sant Pau, 42',
    addressLocality: 'Sabadell',
    postalCode: '08201',
    addressRegion: 'Barcelona',
    addressCountry: 'ES',
  },
  areaServed: ['Sabadell', 'Barberà del Vallès', 'Badia del Vallès', 'Terrassa', 'Castellar del Vallès', 'Sant Quirze del Vallès'],
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 8 },
  priceRange: '€€',
}

const schemaPerson = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Marc',
  jobTitle: 'Fundador y responsable de taller',
  worksFor: { '@type': 'LocalBusiness', name: 'Umbralux', url: 'https://toldossabadell.es' },
  knowsAbout: ['fabricación de toldos a medida', 'pérgolas bioclimáticas', 'motorización Somfy', 'anclajes en fachada'],
}

const schemaBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://toldossabadell.es' },
    { '@type': 'ListItem', position: 2, name: 'Sobre nosotros', item: 'https://toldossabadell.es/sobre-nosotros' },
  ],
}

const cifras = [
  { n: '2004', t: 'año de fundación' },
  { n: '+800', t: 'toldos instalados' },
  { n: '8', t: 'personas en plantilla' },
  { n: '3 años', t: 'de garantía por escrito' },
]

const pasos = [
  { t: 'Medimos antes de presupuestar', d: 'Nunca damos precio por teléfono ni por fotos. Vamos, medimos la fachada, comprobamos el muro y valoramos la orientación. Sin ese paso, el presupuesto es una adivinanza.' },
  { t: 'Fabricamos en el taller', d: 'La perfilería se corta y se monta aquí, en Sant Pau. Eso nos permite hacer medidas que un distribuidor rechaza por salirse de catálogo.' },
  { t: 'Instala quien fabrica', d: 'No subcontratamos a nadie. El equipo que monta el toldo es el mismo que lo ha fabricado, y por eso sabe exactamente cómo tiene que quedar.' },
  { t: 'Volvemos si hace falta', d: 'Tres años de garantía por escrito en estructura, tela y motor. Y mantenimiento después, también en toldos que no hemos puesto nosotros.' },
]

const marcas = ['Somfy', 'Gaviota', 'Llaza', 'Recasens', 'Cherubini', 'Sattler']

const zonas = ['Sabadell', 'Barberà del Vallès', 'Badia del Vallès', 'Terrassa', 'Castellar del Vallès', 'Sant Quirze del Vallès', 'Polinyà', 'Sentmenat']

export default function SobreNosotros() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaPerson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumb) }} />

      <style suppressHydrationWarning>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Montserrat', sans-serif; color: #14232f; background: #fff; }
        :root {
          --marino: #0e2438; --marino-2: #16324c; --dorado: #e8a020; --dorado-2: #c9871a;
          --crema: #faf7f2; --fondo: #f6f8fa; --texto: #14232f; --texto-medio: #4a5c6d;
          --texto-suave: #8296a8; --borde: #e2e8ee;
        }
        .ux-wrap { max-width: 1140px; margin: 0 auto; padding: 0 22px; }
        @media (min-width: 768px) { .ux-wrap { padding: 0 40px; } }

        .ux-eti { display: inline-block; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--dorado); }
        .ux-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: var(--dorado); color: #0e2438; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 0.9rem; padding: 14px 30px; border-radius: 2px; border: none; cursor: pointer; text-decoration: none; transition: background 0.2s ease; }
        .ux-btn:hover { background: var(--dorado-2); }
        .ux-btn-ghost { display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: transparent; color: #fff; font-family: 'Montserrat', sans-serif; font-weight: 600; font-size: 0.9rem; padding: 13px 29px; border-radius: 2px; border: 1px solid rgba(255,255,255,0.35); text-decoration: none; transition: all 0.2s ease; }
        .ux-btn-ghost:hover { border-color: #fff; background: rgba(255,255,255,0.08); }

        /* texto a dos columnas tipo prensa */
        .ux-prensa { column-count: 1; column-gap: 52px; }
        @media (min-width: 820px) { .ux-prensa { column-count: 2; } }
        .ux-prensa p { font-size: 0.95rem; line-height: 1.9; color: var(--texto-medio); font-weight: 300; margin-bottom: 16px; break-inside: avoid; }
        .ux-prensa p:first-child::first-letter {
          float: left; font-size: 3.4rem; line-height: 0.86; font-weight: 800;
          color: var(--marino); margin: 4px 12px 0 0;
        }

        .ux-cifras { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: rgba(255,255,255,0.1); }
        @media (min-width: 760px) { .ux-cifras { grid-template-columns: repeat(4, 1fr); } }

        .ux-pasos { display: grid; grid-template-columns: 1fr; gap: 0; }
        @media (min-width: 900px) { .ux-pasos { grid-template-columns: repeat(2, 1fr); column-gap: 56px; } }

        .ux-pill { display: inline-block; padding: 7px 15px; border: 1px solid var(--borde); border-radius: 2px; font-size: 0.8rem; font-weight: 500; color: var(--texto-medio); }

        .ux-marcas { display: flex; flex-wrap: wrap; gap: 10px 34px; align-items: center; }

        .ux-cta-final { display: flex; flex-direction: column; gap: 26px; align-items: flex-start; justify-content: space-between; }
        @media (min-width: 860px) { .ux-cta-final { flex-direction: row; align-items: center; } }

        .ux-ficha { display: grid; grid-template-columns: 1fr; gap: 0; }
        @media (min-width: 720px) { .ux-ficha { grid-template-columns: 200px 1fr; } }
      `}</style>

      <Navbar />

      <main>

        {/* 1 — HERO EDITORIAL */}
        <section style={{ background: 'var(--crema)', padding: '76px 0 68px' }}>
          <div className="ux-wrap">
            <nav aria-label="breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '30px' }}>
              <a href="/" style={{ fontSize: '0.78rem', color: 'var(--texto-suave)', textDecoration: 'none' }}>Inicio</a>
              <span style={{ color: 'var(--borde)' }}>/</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--texto)', fontWeight: '500' }}>Sobre nosotros</span>
            </nav>

            <p className="ux-eti" style={{ marginBottom: '16px' }}>Quiénes somos</p>
            <h1 style={{ fontSize: 'clamp(2rem, 4.8vw, 3.3rem)', fontWeight: '800', lineHeight: '1.1', letterSpacing: '-0.025em', color: 'var(--texto)', maxWidth: '860px', marginBottom: '22px' }}>
              Llevamos desde 2004 haciendo toldos en el mismo taller de Sabadell
            </h1>
            <p style={{ fontSize: 'clamp(0.98rem, 1.8vw, 1.1rem)', lineHeight: '1.8', color: 'var(--texto-medio)', fontWeight: '300', maxWidth: '620px' }}>
              Ni somos una franquicia ni revendemos producto de catálogo. Fabricamos, instalamos y damos la cara nosotros cuando algo falla.
            </p>
          </div>
        </section>


        {/* 3 — EL OFICIO, TEXTO A DOS COLUMNAS */}
        <section style={{ padding: '80px 0 72px' }}>
          <div className="ux-wrap">
            <p className="ux-eti" style={{ marginBottom: '12px' }}>El oficio</p>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.05rem)', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '34px', maxWidth: '620px', lineHeight: '1.2' }}>
              Veinte años dan para aprender qué funciona y qué no
            </h2>

            <div className="ux-prensa">
              <p>
                Marc empezó montando toldos para otras empresas antes de abrir el taller propio en 2004, con una nave pequeña en el Carrer de Sant Pau y un socio. Los primeros años fueron de extensibles para vecinos del Centre y de la Creu Alta, uno detrás de otro, aprendiendo a base de fachadas distintas.
              </p>
              <p>
                Sabadell tiene un parque de vivienda muy marcado: bloques de los sesenta y setenta con ladrillo perforado, edificios de los noventa con cámara de aire, y luego las unifamiliares de Castellarnau o Can Feu, que son otro mundo. Cada uno pide un anclaje distinto, y equivocarse ahí no se arregla con un tornillo más largo.
              </p>
              <p>
                Con el tiempo entraron las pérgolas bioclimáticas, que cambiaron el tipo de cliente y también el tipo de obra. Y llegó la motorización, que dejó de ser un extra caro para convertirse en lo que más alarga la vida de un toldo. En 2016 nos hicimos instaladores autorizados Somfy.
              </p>
              <p>
                Hoy somos ocho personas y seguimos en el mismo sitio, con más metros. Más de ochocientas instalaciones en Sabadell y alrededores. Lo que no ha cambiado es cómo trabajamos: visita antes de presupuestar, precio cerrado, y el mismo equipo que fabrica es el que monta.
              </p>
            </div>

            <blockquote style={{ borderLeft: '3px solid var(--dorado)', paddingLeft: '24px', marginTop: '44px', maxWidth: '640px' }}>
              <p style={{ fontSize: '1.08rem', lineHeight: '1.7', color: 'var(--marino)', fontWeight: '500', fontStyle: 'italic', marginBottom: '14px' }}>
                Lo que quiero es que el cliente abra el toldo dentro de ocho años y siga yendo igual. Eso no se consigue con la lona, se consigue con el anclaje y con el cálculo previo.
              </p>
              <footer>
                <p style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--texto)' }}>Marc</p>
                <p style={{ fontSize: '0.78rem', color: 'var(--texto-suave)', fontWeight: '300', marginTop: '2px' }}>Fundador y responsable de taller · Umbralux</p>
              </footer>
            </blockquote>
          </div>
        </section>

        {/* 4 — CIFRAS EN FRANJA */}
        <section style={{ background: 'var(--marino-2)' }}>
          <div className="ux-wrap" style={{ padding: 0 }}>
            <div className="ux-cifras">
              {cifras.map((c) => (
                <div key={c.t} style={{ padding: '30px 20px', background: 'var(--marino)' }}>
                  <p style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.1rem)', fontWeight: '800', color: '#fff', letterSpacing: '-0.02em', lineHeight: '1', marginBottom: '8px' }}>{c.n}</p>
                  <p style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.45)', fontWeight: '400', letterSpacing: '0.02em' }}>{c.t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5 — CÓMO TRABAJAMOS */}
        <section style={{ padding: '80px 0 72px' }}>
          <div className="ux-wrap">
            <p className="ux-eti" style={{ marginBottom: '12px' }}>Cómo trabajamos</p>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.05rem)', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '40px', maxWidth: '560px', lineHeight: '1.2' }}>
              Cuatro cosas que no negociamos
            </h2>

            <div className="ux-pasos">
              {pasos.map((p, i) => (
                <div key={p.t} style={{ borderTop: '1px solid var(--borde)', padding: '26px 0' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', marginBottom: '10px' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: '700', color: 'var(--dorado)', letterSpacing: '0.1em', flexShrink: 0 }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--texto)', lineHeight: '1.35' }}>{p.t}</h3>
                  </div>
                  <p style={{ fontSize: '0.89rem', lineHeight: '1.85', color: 'var(--texto-medio)', fontWeight: '300', paddingLeft: '38px' }}>
                    {p.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6 — MARCAS + FICHA */}
        <section style={{ background: 'var(--fondo)', padding: '70px 0' }}>
          <div className="ux-wrap">

            <div style={{ marginBottom: '48px' }}>
              <p className="ux-eti" style={{ marginBottom: '16px' }}>Con qué trabajamos</p>
              <div className="ux-marcas">
                {marcas.map((m) => (
                  <span key={m} style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--texto-suave)', letterSpacing: '0.02em' }}>{m}</span>
                ))}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--texto-medio)', fontWeight: '300', lineHeight: '1.8', marginTop: '18px', maxWidth: '600px' }}>
                Instaladores autorizados Somfy desde 2016. No estamos atados a un solo fabricante, así que la elección se hace por lo que pide cada instalación.
              </p>
            </div>

            <div className="ux-ficha" style={{ borderTop: '1px solid var(--borde)', paddingTop: '28px' }}>
              <p className="ux-eti" style={{ marginBottom: '14px' }}>Ficha</p>
              <div>
                {[
                  ['Razón comercial', 'Umbralux'],
                  ['Actividad', 'Fabricación e instalación de toldos, pérgolas y protección solar'],
                  ['Taller y oficina', 'Carrer de Sant Pau, 42 · 08201 Sabadell'],
                  ['Teléfono', '937 000 000'],
                  ['Horario', 'Lunes a viernes de 8:00 a 18:00 · Sábados de 9:00 a 13:00'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 18px', padding: '12px 0', borderBottom: '1px solid var(--borde)' }}>
                    <p style={{ fontSize: '0.76rem', color: 'var(--texto-suave)', fontWeight: '500', minWidth: '150px' }}>{k}</p>
                    <p style={{ fontSize: '0.88rem', color: 'var(--texto)', fontWeight: '400', flex: 1 }}>{v}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* 7 — ZONA DE SERVICIO */}
        <section style={{ padding: '64px 0' }}>
          <div className="ux-wrap">
            <p className="ux-eti" style={{ marginBottom: '12px' }}>Dónde llegamos</p>
            <h2 style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.7rem)', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '14px', lineHeight: '1.25' }}>
              Sabadell y el resto del Vallès Occidental
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--texto-medio)', lineHeight: '1.8', fontWeight: '300', maxWidth: '620px', marginBottom: '24px' }}>
              La mayor parte del trabajo está en Sabadell, que es donde tenemos el taller y donde conocemos los edificios. También nos desplazamos a los municipios de alrededor sin coste añadido.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {zonas.map((z) => (
                <span key={z} className="ux-pill">{z}</span>
              ))}
            </div>
          </div>
        </section>

        {/* 8 — CTA */}
        <section style={{ background: 'var(--marino)', padding: '58px 0' }}>
          <div className="ux-wrap">
            <div className="ux-cta-final">
              <div>
                <h2 style={{ fontSize: 'clamp(1.35rem, 2.8vw, 1.85rem)', fontWeight: '800', color: '#fff', letterSpacing: '-0.02em', marginBottom: '10px', lineHeight: '1.25' }}>
                  Ven al taller o te visitamos
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.55)', fontWeight: '300', lineHeight: '1.7', maxWidth: '440px' }}>
                  Puedes pasarte por Sant Pau a ver telas y mecanismos, o pedirnos visita a domicilio. Las dos cosas son gratis.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', flexShrink: 0 }}>
                <a href="/contacto" className="ux-btn">Pedir visita</a>
                <a href="tel:+34937000000" className="ux-btn-ghost">937 000 000</a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <Footer />
    </>
  )
}