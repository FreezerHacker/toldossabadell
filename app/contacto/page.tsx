'use client'

import { useState } from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

const schemaContact = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contacto — Umbralux Toldos Sabadell',
  url: 'https://toldossabadell.es/contacto',
  description: 'Pide presupuesto de toldos en Sabadell. Visita gratuita a domicilio y precio cerrado en menos de 24 horas.',
  mainEntity: {
    '@type': 'LocalBusiness',
    name: 'Umbralux',
    telephone: '+34937000000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Carrer de Sant Pau, 42',
      addressLocality: 'Sabadell',
      postalCode: '08201',
      addressRegion: 'Barcelona',
      addressCountry: 'ES',
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '09:00', closes: '13:00' },
    ],
  },
}

const schemaBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://toldossabadell.es' },
    { '@type': 'ListItem', position: 2, name: 'Contacto', item: 'https://toldossabadell.es/contacto' },
  ],
}

const zonas = ['Sabadell', 'Barberà del Vallès', 'Badia del Vallès', 'Terrassa', 'Castellar del Vallès', 'Sant Quirze del Vallès', 'Polinyà', 'Sentmenat']

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', telefono: '', email: '', tipo: '', mensaje: '', privacidad: false })
  const [estado, setEstado] = useState('idle')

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
    } catch { setEstado('error') }
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaContact) }} />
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
        .ux-btn-linea { display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: transparent; color: var(--texto); font-family: 'Montserrat', sans-serif; font-weight: 600; font-size: 0.9rem; padding: 13px 29px; border-radius: 2px; border: 1px solid var(--borde); cursor: pointer; text-decoration: none; transition: all 0.2s ease; }
        .ux-btn-linea:hover { border-color: var(--marino); }

        /* tres vias de contacto */
        .ux-vias { display: grid; grid-template-columns: 1fr; gap: 1px; background: var(--borde); border: 1px solid var(--borde); }
        @media (min-width: 800px) { .ux-vias { grid-template-columns: repeat(3, 1fr); } }
        .ux-via { background: #fff; padding: 34px 28px; transition: background 0.2s ease; }
        .ux-via:hover { background: var(--crema); }

        /* formulario */
        .ux-form-row { display: grid; grid-template-columns: 1fr; gap: 16px; }
        @media (min-width: 620px) { .ux-form-row { grid-template-columns: 1fr 1fr; } }

        .ux-input {
          width: 100%; background: #fff; border: 1px solid var(--borde);
          border-radius: 2px; padding: 14px 16px; color: var(--texto);
          font-family: 'Montserrat', sans-serif; font-size: 0.9rem; font-weight: 400;
          outline: none; transition: border-color 0.2s ease; -webkit-appearance: none;
        }
        .ux-input:focus { border-color: var(--marino); }
        .ux-input::placeholder { color: var(--texto-suave); font-weight: 300; }
        .ux-label { display: block; font-size: 0.74rem; font-weight: 600; color: var(--texto-medio); margin-bottom: 7px; letter-spacing: 0.04em; text-transform: uppercase; }

        .ux-pill { display: inline-block; padding: 7px 15px; border: 1px solid var(--borde); border-radius: 2px; font-size: 0.8rem; font-weight: 500; color: var(--texto-medio); }

        .ux-datos-pie { display: grid; grid-template-columns: 1fr; gap: 28px; }
        @media (min-width: 760px) { .ux-datos-pie { grid-template-columns: repeat(3, 1fr); } }
      `}</style>

      <Navbar />

      <main>

        {/* 1 — HERO COMPACTO */}
        <section style={{ background: 'var(--marino)', padding: '68px 0 62px' }}>
          <div className="ux-wrap">
            <nav aria-label="breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '26px' }}>
              <a href="/" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', textDecoration: 'none' }}>Inicio</a>
              <span style={{ color: 'rgba(255,255,255,0.25)' }}>/</span>
              <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.82)', fontWeight: '500' }}>Contacto</span>
            </nav>

            <p className="ux-eti" style={{ marginBottom: '14px' }}>Contacto · Sabadell</p>
            <h1 style={{ fontSize: 'clamp(2rem, 4.6vw, 3.1rem)', fontWeight: '800', lineHeight: '1.1', color: '#fff', letterSpacing: '-0.025em', marginBottom: '18px', maxWidth: '740px' }}>
              Visita y presupuesto gratis, sin compromiso
            </h1>
            <p style={{ fontSize: 'clamp(0.95rem, 1.7vw, 1.05rem)', color: 'rgba(255,255,255,0.6)', lineHeight: '1.75', fontWeight: '300', maxWidth: '540px' }}>
              Vamos a tu domicilio en Sabadell, medimos y te damos precio cerrado en menos de 24 horas. No damos precio por teléfono porque sin ver la fachada sería inventárselo.
            </p>
          </div>
        </section>

        {/* 2 — TRES VÍAS */}
        <section style={{ padding: '58px 0 0' }}>
          <div className="ux-wrap">
            <div className="ux-vias">

              <a href="tel:+34937000000" className="ux-via" style={{ textDecoration: 'none', display: 'block' }}>
                <p className="ux-eti" style={{ marginBottom: '14px' }}>Lo más rápido</p>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--texto)', marginBottom: '8px', letterSpacing: '-0.01em' }}>
                  937 000 000
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--texto-medio)', lineHeight: '1.75', fontWeight: '300' }}>
                  Llámanos y en cinco minutos te decimos si tu caso tiene solución fácil y por dónde van los números.
                </p>
              </a>

              <div className="ux-via">
                <p className="ux-eti" style={{ marginBottom: '14px' }}>Escríbenos</p>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--texto)', marginBottom: '8px', letterSpacing: '-0.01em', wordBreak: 'break-word' }}>
                  info@toldossabadell.es
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--texto-medio)', lineHeight: '1.75', fontWeight: '300' }}>
                  Si nos mandas medidas aproximadas y una foto de la fachada, podemos afinar bastante antes de la visita.
                </p>
              </div>

              <div className="ux-via">
                <p className="ux-eti" style={{ marginBottom: '14px' }}>Ven al taller</p>
                <h2 style={{ fontSize: '1.05rem', fontWeight: '800', color: 'var(--texto)', marginBottom: '8px', letterSpacing: '-0.01em', lineHeight: '1.35' }}>
                  Carrer de Sant Pau, 42
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--texto-medio)', lineHeight: '1.75', fontWeight: '300' }}>
                  08201 Sabadell. Aquí tienes el muestrario de telas y los mecanismos montados para verlos funcionar.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* 3 — FORMULARIO A ANCHO DE LECTURA */}
        <section style={{ padding: '72px 0' }}>
          <div className="ux-wrap">
            <div style={{ maxWidth: '720px' }}>

              <p className="ux-eti" style={{ marginBottom: '12px' }}>Formulario</p>
              <h2 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.05rem)', fontWeight: '800', letterSpacing: '-0.02em', marginBottom: '12px', lineHeight: '1.2' }}>
                Cuéntanos qué necesitas
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--texto-medio)', lineHeight: '1.8', fontWeight: '300', marginBottom: '38px' }}>
                Rellena lo que puedas y te llamamos nosotros. Los campos con asterisco son los únicos imprescindibles.
              </p>

              {estado === 'ok' ? (
                <div style={{ border: '1px solid var(--borde)', borderTop: '3px solid var(--dorado)', padding: '48px 36px', textAlign: 'center' }}>
                  <p style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--texto)', marginBottom: '12px', letterSpacing: '-0.01em' }}>
                    Solicitud recibida
                  </p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--texto-medio)', lineHeight: '1.8', fontWeight: '300', marginBottom: '26px', maxWidth: '440px', margin: '0 auto 26px' }}>
                    Te llamamos en menos de 24 horas laborables. Si lo necesitas antes, marca el{' '}
                    <a href="tel:+34937000000" style={{ color: 'var(--marino)', fontWeight: '700' }}>937 000 000</a>.
                  </p>
                  <button onClick={() => setEstado('idle')} className="ux-btn-linea">Enviar otra consulta</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                  <div className="ux-form-row">
                    <div>
                      <label className="ux-label" htmlFor="nombre">Nombre *</label>
                      <input id="nombre" type="text" name="nombre" value={form.nombre} onChange={handleChange} required placeholder="Tu nombre" className="ux-input" />
                    </div>
                    <div>
                      <label className="ux-label" htmlFor="telefono">Teléfono *</label>
                      <input id="telefono" type="tel" name="telefono" value={form.telefono} onChange={handleChange} required placeholder="600 000 000" className="ux-input" />
                    </div>
                  </div>

                  <div className="ux-form-row">
                    <div>
                      <label className="ux-label" htmlFor="email">Email</label>
                      <input id="email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="tu@email.com" className="ux-input" />
                    </div>
                    <div>
                      <label className="ux-label" htmlFor="tipo">Qué te interesa</label>
                      <select id="tipo" name="tipo" value={form.tipo} onChange={handleChange} className="ux-input" style={{ cursor: 'pointer' }}>
                        <option value="">Selecciona una opción</option>
                        <option value="terraza">Toldo para terraza</option>
                        <option value="balcones-ventanas">Toldo para balcón o ventana</option>
                        <option value="pergola">Pérgola</option>
                        <option value="motorizado">Toldo motorizado</option>
                        <option value="motorizar">Motorizar un toldo que ya tengo</option>
                        <option value="reparacion">Reparación o cambio de lona</option>
                        <option value="no-se">No lo sé, necesito asesoramiento</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="ux-label" htmlFor="mensaje">Cuéntanos algo más</label>
                    <textarea id="mensaje" name="mensaje" value={form.mensaje} onChange={handleChange} rows={5} placeholder="Barrio de Sabadell, medidas aproximadas, orientación de la fachada, si es piso o unifamiliar..." className="ux-input" style={{ resize: 'vertical' }} />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '11px' }}>
                    <input type="checkbox" name="privacidad" id="privacidad" checked={form.privacidad} onChange={handleChange} required style={{ marginTop: '3px', accentColor: '#e8a020', flexShrink: 0, width: '16px', height: '16px' }} />
                    <label htmlFor="privacidad" style={{ fontSize: '0.79rem', color: 'var(--texto-medio)', lineHeight: '1.65', cursor: 'pointer', fontWeight: '300' }}>
                      He leído y acepto la <a href="/politica-privacidad" style={{ color: 'var(--marino)', textDecoration: 'underline' }}>política de privacidad</a>. Mis datos se usan solo para responder a esta solicitud.
                    </label>
                  </div>

                  {estado === 'error' && (
                    <div style={{ border: '1px solid rgba(217,79,43,0.25)', background: 'rgba(217,79,43,0.04)', padding: '14px 18px' }}>
                      <p style={{ fontSize: '0.85rem', color: '#d94f2b', fontWeight: '500' }}>
                        No se ha podido enviar. Llámanos al{' '}
                        <a href="tel:+34937000000" style={{ color: 'var(--marino)', fontWeight: '700' }}>937 000 000</a> y lo resolvemos.
                      </p>
                    </div>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap', marginTop: '4px' }}>
                    <button type="submit" disabled={estado === 'enviando' || !form.privacidad} className="ux-btn" style={{ opacity: !form.privacidad ? 0.5 : 1, cursor: !form.privacidad ? 'not-allowed' : 'pointer' }}>
                      {estado === 'enviando' ? 'Enviando…' : 'Solicitar presupuesto'}
                    </button>
                    <p style={{ fontSize: '0.78rem', color: 'var(--texto-suave)', fontWeight: '300' }}>
                      Respuesta en menos de 24 h · Sin compromiso
                    </p>
                  </div>

                </form>
              )}

            </div>
          </div>
        </section>

        {/* 4 — HORARIO Y ZONA */}
        <section style={{ background: 'var(--fondo)', padding: '62px 0' }}>
          <div className="ux-wrap">
            <div className="ux-datos-pie">

              <div>
                <p className="ux-eti" style={{ marginBottom: '14px' }}>Horario</p>
                <p style={{ fontSize: '0.9rem', color: 'var(--texto)', fontWeight: '500', marginBottom: '5px' }}>Lunes a viernes · 8:00 – 18:00</p>
                <p style={{ fontSize: '0.9rem', color: 'var(--texto)', fontWeight: '500', marginBottom: '5px' }}>Sábados · 9:00 – 13:00</p>
                <p style={{ fontSize: '0.86rem', color: 'var(--texto-suave)', fontWeight: '300' }}>Domingos cerrado</p>
              </div>

              <div>
                <p className="ux-eti" style={{ marginBottom: '14px' }}>Taller y oficina</p>
                <p style={{ fontSize: '0.9rem', color: 'var(--texto)', fontWeight: '500', marginBottom: '5px' }}>Carrer de Sant Pau, 42</p>
                <p style={{ fontSize: '0.9rem', color: 'var(--texto)', fontWeight: '500', marginBottom: '5px' }}>08201 Sabadell</p>
                <p style={{ fontSize: '0.86rem', color: 'var(--texto-suave)', fontWeight: '300' }}>Barcelona</p>
              </div>

              <div>
                <p className="ux-eti" style={{ marginBottom: '14px' }}>Sin coste de desplazamiento</p>
                <p style={{ fontSize: '0.86rem', color: 'var(--texto-medio)', lineHeight: '1.8', fontWeight: '300' }}>
                  La visita a domicilio es gratuita en toda nuestra zona de trabajo, salga o no salga presupuesto de ella.
                </p>
              </div>

            </div>

            <div style={{ borderTop: '1px solid var(--borde)', marginTop: '40px', paddingTop: '30px' }}>
              <p className="ux-eti" style={{ marginBottom: '16px' }}>Zona de trabajo</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {zonas.map((z) => (
                  <span key={z} className="ux-pill">{z}</span>
                ))}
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