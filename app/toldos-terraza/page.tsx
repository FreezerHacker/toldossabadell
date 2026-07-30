'use client'

import { useState } from 'react'
import Navbar from '../../components/navbar'
import Footer from '../../components/Footer'

const schemaFAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: '¿Cuánto cuesta un toldo de terraza en Sabadell?', acceptedAnswer: { '@type': 'Answer', text: 'Un extensible básico parte de 340 € instalado. Con cofre, desde 495 €. Motorizado con sensor de viento, desde 680 €. El precio final depende de las medidas y de la tela; siempre se cierra antes de empezar.' } },
    { '@type': 'Question', name: '¿Necesito permiso de la comunidad?', acceptedAnswer: { '@type': 'Answer', text: 'En la mayoría de comunidades de Sabadell sí, sobre todo si afecta a fachada. Muchas tienen ya un modelo y un color aprobados en junta. Te decimos en la visita qué documentación suelen pedir.' } },
    { '@type': 'Question', name: '¿Cuánto se tarda desde que acepto el presupuesto?', acceptedAnswer: { '@type': 'Answer', text: 'Entre 10 y 15 días laborables de fabricación. La instalación de un toldo de terraza estándar se resuelve en una jornada.' } },
    { '@type': 'Question', name: '¿Aguanta el viento del Vallès?', acceptedAnswer: { '@type': 'Answer', text: 'Un toldo extensible no está diseñado para quedarse abierto con rachas fuertes. Si la terraza está expuesta, recomendamos cofre con sensor de viento: se recoge solo al detectar ráfagas.' } }
  ],
}

const schemaBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://toldossabadell.es' },
    { '@type': 'ListItem', position: 2, name: 'Toldos para terraza', item: 'https://toldossabadell.es/toldos-terraza' },
  ],
}

const modelos = [
  { nombre: 'Extensible sin cofre', ideal: 'Terrazas resguardadas y presupuestos ajustados. La lona queda a la vista al recogerse.', desde: '340 €' },
  { nombre: 'Extensible con cofre', ideal: 'El más instalado en Sabadell. La lona se guarda en un cajón de aluminio: dura más y queda limpio.', desde: '495 €' },
  { nombre: 'Cofre motorizado', ideal: 'Terrazas de uso diario. Mando a distancia y opción de sensor de viento.', desde: '680 €' },
  { nombre: 'Punto recto reforzado', ideal: 'Terrazas estrechas o con poco espacio de proyección frontal.', desde: '390 €' }
]

const specs = [
  { t: 'Estructura', d: 'Perfilería de aluminio extruido con lacado al horno según carta RAL. Brazos articulados con cable de acero inoxidable recubierto en poliamida y muelles de tracción regulables. Soportes de fijación en acero galvanizado con tratamiento anticorrosión, dimensionados según el tipo de muro.' },
  { t: 'Telas', d: 'Acrílico tintado en masa de 300 g/m² como estándar: no destiñe con el sol y aguanta bien el ciclo de calor y humedad del Vallès. Disponibles también lonas microperforadas para zonas de mucho viento y PVC para uso semipermanente. Más de 200 referencias de color.' },
  { t: 'Anclajes', d: 'En Sabadell la mayoría de bloques son de los años 60 a 80, con fachadas de ladrillo perforado o gero. Cada tipo de muro pide un anclaje distinto: químico, mecánico o pasante. Se decide en la visita, no por catálogo.' },
  { t: 'Mantenimiento', d: 'Un toldo de terraza pide una limpieza al año con agua y jabón neutro, y revisión de tensión de brazos cada dos o tres temporadas. Nosotros hacemos ese mantenimiento en cualquier toldo, sea nuestro o no.' }
]

const faqs = [
  { q: '¿Cuánto cuesta un toldo de terraza en Sabadell?', a: 'Un extensible básico parte de 340 € instalado. Con cofre, desde 495 €. Motorizado con sensor de viento, desde 680 €. El precio final depende de las medidas y de la tela; siempre se cierra antes de empezar.' },
  { q: '¿Necesito permiso de la comunidad?', a: 'En la mayoría de comunidades de Sabadell sí, sobre todo si afecta a fachada. Muchas tienen ya un modelo y un color aprobados en junta. Te decimos en la visita qué documentación suelen pedir.' },
  { q: '¿Cuánto se tarda desde que acepto el presupuesto?', a: 'Entre 10 y 15 días laborables de fabricación. La instalación de un toldo de terraza estándar se resuelve en una jornada.' },
  { q: '¿Aguanta el viento del Vallès?', a: 'Un toldo extensible no está diseñado para quedarse abierto con rachas fuertes. Si la terraza está expuesta, recomendamos cofre con sensor de viento: se recoge solo al detectar ráfagas.' }
]

const barrios = ['Centre', 'Creu Alta', 'Ca n\'Oriac', 'Gràcia', 'La Concòrdia', 'Torre-romeu', 'Can Rull', 'Els Merinals', 'Castellarnau', 'Can Feu']

export default function ToldosTerraza() {
  const [abierto, setAbierto] = useState<number | null>(0)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFAQ) }} />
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

        /* franja de datos */
        .ux-datos { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: rgba(255,255,255,0.1); }
        @media (min-width: 760px) { .ux-datos { grid-template-columns: repeat(4, 1fr); } }

        /* tabla */
        .ux-tabla { width: 100%; border-collapse: collapse; }
        .ux-tabla th { text-align: left; padding: 14px 18px; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--texto-suave); border-bottom: 2px solid var(--marino); }
        .ux-tabla td { padding: 20px 18px; border-bottom: 1px solid var(--borde); vertical-align: top; font-size: 0.9rem; color: var(--texto-medio); font-weight: 300; line-height: 1.65; }
        .ux-tabla tr:hover td { background: var(--crema); }
        .ux-tabla .ux-m { font-weight: 600; color: var(--texto); font-size: 0.92rem; }
        .ux-tabla .ux-p { font-weight: 700; color: var(--marino); white-space: nowrap; text-align: right; }
        .ux-th-ocultar { display: none; }
        @media (max-width: 720px) {
          .ux-tabla thead { display: none; }
          .ux-tabla tr { display: block; border-bottom: 1px solid var(--borde); padding: 18px 0; }
          .ux-tabla td { display: block; border: none; padding: 2px 0; }
          .ux-tabla .ux-p { text-align: left; padding-top: 10px; }
        }

        /* galeria asimetrica */
        .ux-gal { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .ux-gal > div { overflow: hidden; background: var(--borde); }
        .ux-gal img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.6s ease; }
        .ux-gal > div:hover img { transform: scale(1.05); }
        .ux-g1 { grid-column: span 2; aspect-ratio: 16/9; }
        .ux-g2, .ux-g3, .ux-g4, .ux-g5 { aspect-ratio: 1/1; }
        @media (min-width: 760px) {
          .ux-gal { grid-template-columns: repeat(12, 1fr); grid-auto-rows: 150px; gap: 12px; }
          .ux-g1 { grid-column: span 7; grid-row: span 2; aspect-ratio: auto; }
          .ux-g2 { grid-column: span 5; grid-row: span 1; aspect-ratio: auto; }
          .ux-g3 { grid-column: span 5; grid-row: span 1; aspect-ratio: auto; }
          .ux-g4 { grid-column: span 6; grid-row: span 1; aspect-ratio: auto; }
          .ux-g5 { grid-column: span 6; grid-row: span 1; aspect-ratio: auto; }
        }

        /* dudas 2 columnas */
        .ux-dudas { display: grid; grid-template-columns: 1fr; gap: 32px 48px; }
        @media (min-width: 820px) { .ux-dudas { grid-template-columns: 1fr 1fr; } }

        .ux-pill { display: inline-block; padding: 7px 15px; border: 1px solid var(--borde); border-radius: 2px; font-size: 0.8rem; font-weight: 500; color: var(--texto-medio); transition: all 0.2s ease; }
        .ux-pill:hover { border-color: var(--dorado); color: var(--marino); }

        .ux-cta-final { display: flex; flex-direction: column; gap: 26px; align-items: flex-start; justify-content: space-between; }
        @media (min-width: 860px) { .ux-cta-final { flex-direction: row; align-items: center; } }

        .ux-nav-links { display: none; }
        @media (min-width: 900px) { .ux-nav-links { display: flex; } }
      `}</style>

      {/* NAVBAR */}
      <Navbar />

      <main>

        {/* 1 — HERO IMAGEN COMPLETA */}
        <section style={{ position: 'relative', minHeight: '58vh', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
          <img
            src="/images/toldos-terraza-hero-sabadell.webp"
            alt="Toldos para terraza en Sabadell — Umbralux"
            width={1920}
            height={1080}
            loading="eager"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(14,36,56,0.94) 0%, rgba(14,36,56,0.72) 45%, rgba(14,36,56,0.35) 100%)' }} />

          <div className="ux-wrap" style={{ position: 'relative', zIndex: 1, width: '100%', paddingTop: '48px', paddingBottom: '52px' }}>
            <nav aria-label="breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '28px' }}>
              <a href="/" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Inicio</a>
              <span style={{ color: 'rgba(255,255,255,0.28)' }}>/</span>
              <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.82)', fontWeight: '500' }}>Toldos para terraza</span>
            </nav>

            <p className="ux-eti" style={{ marginBottom: '14px' }}>Toldos para terraza · Sabadell</p>
            <h1 style={{ fontSize: 'clamp(2.1rem, 5.2vw, 3.6rem)', fontWeight: '800', lineHeight: '1.06', color: '#fff', letterSpacing: '-0.02em', marginBottom: '18px', maxWidth: '780px' }}>
              Toldos para terraza<br />en Sabadell
            </h1>
            <p style={{ fontSize: 'clamp(0.95rem, 1.7vw, 1.05rem)', color: 'rgba(255,255,255,0.68)', lineHeight: '1.75', fontWeight: '300', maxWidth: '520px' }}>
              Fabricación a medida e instalación en toda Sabadell. Estructura de aluminio lacado, telas acrílicas tintadas en masa y garantía de 3 años por escrito.
            </p>
          </div>
        </section>

        {/* 2 — FRANJA DE DATOS */}
        <section style={{ background: 'var(--marino-2)' }}>
          <div className="ux-wrap" style={{ padding: 0 }}>
            <div className="ux-datos">
              <div style={{ padding: '24px 20px', background: 'var(--marino)' }}>
                <p style={{ fontSize: '0.64rem', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '7px' }}>Desde</p>
                <p style={{ fontSize: 'clamp(1.1rem, 2.4vw, 1.45rem)', fontWeight: '800', color: '#fff', letterSpacing: '-0.01em' }}>340 €</p>
              </div>
              <div style={{ padding: '24px 20px', background: 'var(--marino)' }}>
                <p style={{ fontSize: '0.64rem', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '7px' }}>Instalación</p>
                <p style={{ fontSize: 'clamp(1.1rem, 2.4vw, 1.45rem)', fontWeight: '800', color: '#fff', letterSpacing: '-0.01em' }}>1 día</p>
              </div>
              <div style={{ padding: '24px 20px', background: 'var(--marino)' }}>
                <p style={{ fontSize: '0.64rem', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '7px' }}>Garantía</p>
                <p style={{ fontSize: 'clamp(1.1rem, 2.4vw, 1.45rem)', fontWeight: '800', color: '#fff', letterSpacing: '-0.01em' }}>3 años</p>
              </div>
              <div style={{ padding: '24px 20px', background: 'var(--marino)' }}>
                <p style={{ fontSize: '0.64rem', fontWeight: '600', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '7px' }}>Medidas</p>
                <p style={{ fontSize: 'clamp(1.1rem, 2.4vw, 1.45rem)', fontWeight: '800', color: '#fff', letterSpacing: '-0.01em' }}>A medida</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3 — INTRO EDITORIAL */}
        <section style={{ padding: '84px 0 76px' }}>
          <div className="ux-wrap">
            <div style={{ maxWidth: '740px' }}>
              <p style={{ fontSize: 'clamp(1.15rem, 2.4vw, 1.45rem)', lineHeight: '1.6', color: 'var(--texto)', fontWeight: '400', marginBottom: '26px', letterSpacing: '-0.01em' }}>
                Una terraza orientada al sur en Sabadell es inutilizable de junio a septiembre a partir de las once de la mañana. No es cuestión de gusto: son treinta y tantos grados a pleno sol sobre una superficie de obra que además acumula calor y lo devuelve por la noche.
              </p>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.9', color: 'var(--texto-medio)', fontWeight: '300', marginBottom: '18px' }}>
                Un toldo bien dimensionado corta el problema de raíz. Baja la temperatura de la terraza entre cinco y ocho grados, protege el mobiliario de exterior de la decoloración y, si está bien orientado, reduce también la carga térmica que entra por el ventanal del salón.
              </p>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.9', color: 'var(--texto-medio)', fontWeight: '300' }}>
                Lo que marca la diferencia no es la lona, es el cálculo previo: la proyección necesaria según la orientación de la fachada, el tipo de anclaje que admite el muro y la altura a la que hay que montarlo para que la sombra caiga donde tiene que caer a la hora que más se usa la terraza.
              </p>

              <blockquote style={{ borderLeft: '3px solid var(--dorado)', paddingLeft: '24px', marginTop: '40px' }}>
                <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--marino)', fontWeight: '500', fontStyle: 'italic' }}>
                  Un toldo mal proyectado da sombra a las dos del mediodía y a las cinco no sirve de nada. Por eso medimos antes de presupuestar.
                </p>
              </blockquote>
            </div>
          </div>
        </section>

        {/* 4 — TABLA COMPARATIVA */}
        <section style={{ background: 'var(--fondo)', padding: '76px 0' }}>
          <div className="ux-wrap">
            <p className="ux-eti" style={{ marginBottom: '12px' }}>Comparativa</p>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.05rem)', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '34px', maxWidth: '560px', lineHeight: '1.2' }}>
              Qué modelo encaja con tu caso
            </h2>

            <div style={{ background: '#fff', border: '1px solid var(--borde)', padding: '6px 8px' }}>
              <table className="ux-tabla">
                <thead>
                  <tr>
                    <th style={{ width: '26%' }}>Modelo</th>
                    <th>Ideal para</th>
                    <th style={{ textAlign: 'right', width: '14%' }}>Desde</th>
                  </tr>
                </thead>
                <tbody>
                  {modelos.map((m) => (
                    <tr key={m.nombre}>
                      <td className="ux-m">{m.nombre}</td>
                      <td>{m.ideal}</td>
                      <td className="ux-p">{m.desde}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: '0.76rem', color: 'var(--texto-suave)', marginTop: '14px', fontWeight: '300' }}>
              Precios orientativos con instalación incluida. El importe final depende de las medidas, la tela y el tipo de anclaje.
            </p>
          </div>
        </section>

        {/* 5 — GALERÍA ASIMÉTRICA */}
        <section style={{ padding: '76px 0' }}>
          <div className="ux-wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '30px' }}>
              <div>
                <p className="ux-eti" style={{ marginBottom: '12px' }}>Instalaciones</p>
                <h2 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.05rem)', fontWeight: '800', letterSpacing: '-0.02em', lineHeight: '1.2' }}>
                  Toldos para terraza en Sabadell
                </h2>
              </div>
              <a href="/contacto" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--marino)', textDecoration: 'none', borderBottom: '2px solid var(--dorado)', paddingBottom: '3px' }}>
                Pedir presupuesto
              </a>
            </div>

            <div className="ux-gal">
              <div className="ux-g1"><img src="/images/toldo-para-terrazas-sabadell-1.webp" alt="Toldos para terraza instalado en Sabadell — trabajo 1" width={900} height={700} loading="lazy" /></div>
              <div className="ux-g2"><img src="/images/toldo-para-terrazas-sabadell-2.webp" alt="Toldos para terraza instalado en Sabadell — trabajo 2" width={900} height={700} loading="lazy" /></div>
              <div className="ux-g3"><img src="/images/toldo-para-terrazas-sabadell-3.webp" alt="Toldos para terraza instalado en Sabadell — trabajo 3" width={900} height={700} loading="lazy" /></div>
              <div className="ux-g4"><img src="/images/toldo-para-terrazas-sabadell-4.webp" alt="Toldos para terraza instalado en Sabadell — trabajo 4" width={900} height={700} loading="lazy" /></div>
              <div className="ux-g5"><img src="/images/toldo-para-terrazas-sabadell-5.webp" alt="Toldos para terraza instalado en Sabadell — trabajo 5" width={900} height={700} loading="lazy" /></div>
            </div>
          </div>
        </section>

        {/* 6 — ESPECIFICACIONES */}
        <section style={{ background: 'var(--crema)', padding: '76px 0' }}>
          <div className="ux-wrap">
            <p className="ux-eti" style={{ marginBottom: '12px' }}>Ficha técnica</p>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.05rem)', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '34px', maxWidth: '540px', lineHeight: '1.2' }}>
              Qué llevas exactamente
            </h2>

            <div style={{ maxWidth: '860px' }}>
              {specs.map((s, i) => (
                <div key={s.t} style={{ borderTop: i === 0 ? '1px solid var(--borde)' : 'none', borderBottom: '1px solid var(--borde)' }}>
                  <button
                    onClick={() => setAbierto(abierto === i ? null : i)}
                    style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '20px', padding: '22px 0', textAlign: 'left', fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <span style={{ fontSize: '0.7rem', fontWeight: '700', color: 'var(--dorado)', letterSpacing: '0.1em', flexShrink: 0, width: '26px' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span style={{ flex: 1, fontSize: 'clamp(0.95rem, 2vw, 1.05rem)', fontWeight: '600', color: 'var(--texto)' }}>
                      {s.t}
                    </span>
                    <span style={{ flexShrink: 0, width: '20px', height: '20px', position: 'relative', display: 'inline-block' }}>
                      <span style={{ position: 'absolute', top: '9px', left: 0, width: '20px', height: '1.5px', background: 'var(--marino)' }} />
                      <span style={{ position: 'absolute', top: '9px', left: 0, width: '20px', height: '1.5px', background: 'var(--marino)', transform: abierto === i ? 'rotate(0deg)' : 'rotate(90deg)', transition: 'transform 0.25s ease' }} />
                    </span>
                  </button>
                  {abierto === i && (
                    <p style={{ paddingLeft: '46px', paddingBottom: '24px', paddingRight: '20px', fontSize: '0.9rem', lineHeight: '1.85', color: 'var(--texto-medio)', fontWeight: '300', maxWidth: '660px' }}>
                      {s.d}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7 — DUDAS FRECUENTES */}
        <section style={{ padding: '76px 0' }}>
          <div className="ux-wrap">
            <p className="ux-eti" style={{ marginBottom: '12px' }}>Dudas frecuentes</p>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.05rem)', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '40px', lineHeight: '1.2' }}>
              Lo que nos preguntan antes de contratar
            </h2>

            <div className="ux-dudas">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--marino)', marginBottom: '10px', lineHeight: '1.45' }}>
                    {f.q}
                  </h3>
                  <p style={{ fontSize: '0.88rem', lineHeight: '1.85', color: 'var(--texto-medio)', fontWeight: '300' }}>
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8 — ZONAS DE SABADELL */}
        <section style={{ background: 'var(--fondo)', padding: '64px 0' }}>
          <div className="ux-wrap">
            <p className="ux-eti" style={{ marginBottom: '12px' }}>Dónde instalamos</p>
            <h2 style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.7rem)', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '16px', lineHeight: '1.25' }}>
              Barrios de Sabadell donde trabajamos
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--texto-medio)', lineHeight: '1.8', fontWeight: '300', maxWidth: '620px', marginBottom: '26px' }}>
              Cubrimos toda Sabadell y el resto del Vallès Occidental. Si tu zona no aparece en la lista, llámanos y te lo confirmamos en un minuto.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {barrios.map((b) => (
                <span key={b} className="ux-pill">{b}</span>
              ))}
            </div>
          </div>
        </section>

        {/* 9 — CTA FINAL */}
        <section style={{ background: 'var(--marino)', padding: '58px 0' }}>
          <div className="ux-wrap">
            <div className="ux-cta-final">
              <div>
                <h2 style={{ fontSize: 'clamp(1.35rem, 2.8vw, 1.85rem)', fontWeight: '800', color: '#fff', letterSpacing: '-0.02em', marginBottom: '10px', lineHeight: '1.25' }}>
                  Visita y presupuesto gratis
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.55)', fontWeight: '300', lineHeight: '1.7', maxWidth: '420px' }}>
                  Nos desplazamos a tu domicilio en Sabadell, tomamos medidas y te damos precio cerrado en menos de 24 horas.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', flexShrink: 0 }}>
                <a href="/contacto" className="ux-btn">Pedir presupuesto</a>
                <a href="tel:+34937220000" className="ux-btn-ghost">937 220 000</a>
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