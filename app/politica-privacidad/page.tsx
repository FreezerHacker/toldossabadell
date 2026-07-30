import type { Metadata } from 'next'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export const metadata: Metadata = {
  title: 'Política de Privacidad | Umbralux · Toldos en Sabadell',
  description: 'Política de privacidad de Umbralux. Tratamiento de datos personales conforme al RGPD y la LOPDGDD.',
  robots: { index: false, follow: true },
}

const tratamientos = [
  ['Nombre', 'Identificar a quien solicita el presupuesto y dirigirnos a esa persona', 'Consentimiento (art. 6.1.a RGPD)'],
  ['Teléfono', 'Llamar para concretar la visita técnica y resolver dudas', 'Consentimiento (art. 6.1.a RGPD)'],
  ['Email', 'Enviar el presupuesto por escrito si se facilita', 'Consentimiento (art. 6.1.a RGPD)'],
  ['Tipo de producto', 'Preparar la visita con la información técnica adecuada', 'Consentimiento (art. 6.1.a RGPD)'],
  ['Mensaje', 'Conocer el detalle de la solicitud antes de la visita', 'Consentimiento (art. 6.1.a RGPD)'],
]

const derechos = [
  ['Acceso', 'Saber qué datos tuyos tratamos y con qué finalidad.'],
  ['Rectificación', 'Corregir los datos que sean inexactos o estén incompletos.'],
  ['Supresión', 'Pedir que los eliminemos cuando ya no sean necesarios para la finalidad por la que se recogieron.'],
  ['Oposición', 'Oponerte al tratamiento por motivos relacionados con tu situación particular.'],
  ['Limitación', 'Solicitar que restrinjamos el tratamiento mientras se verifica una reclamación.'],
  ['Portabilidad', 'Recibir tus datos en un formato estructurado y de uso común.'],
  ['Retirar el consentimiento', 'En cualquier momento y sin que ello afecte a la licitud del tratamiento anterior.'],
]

export default function PoliticaPrivacidad() {
  return (
    <>
      <style suppressHydrationWarning>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Montserrat', sans-serif; color: #14232f; background: #fff; }
        :root {
          --marino: #0e2438; --dorado: #e8a020; --crema: #faf7f2; --fondo: #f6f8fa;
          --texto: #14232f; --texto-medio: #4a5c6d; --texto-suave: #8296a8; --borde: #e2e8ee;
        }
        .ux-wrap { max-width: 1140px; margin: 0 auto; padding: 0 22px; }
        @media (min-width: 768px) { .ux-wrap { padding: 0 40px; } }
        .ux-legal { max-width: 820px; }
        .ux-eti { display: inline-block; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: var(--dorado); }
        .lg-h2 { font-size: 1.05rem; font-weight: 800; color: var(--texto); margin: 44px 0 14px; letter-spacing: -0.01em; }
        .lg-h3 { font-size: 0.92rem; font-weight: 700; color: var(--texto); margin: 26px 0 9px; }
        .lg-p { font-size: 0.9rem; color: var(--texto-medio); line-height: 1.9; margin-bottom: 13px; font-weight: 300; }
        .lg-p strong { font-weight: 600; color: var(--texto); }
        .lg-p a { color: var(--marino); text-decoration: underline; }
        .lg-datos { background: var(--crema); border-left: 3px solid var(--dorado); padding: 24px 26px; margin: 8px 0 4px; }
        .lg-fila { display: flex; flex-wrap: wrap; gap: 4px 18px; padding: 9px 0; border-bottom: 1px solid rgba(14,36,56,0.07); }
        .lg-fila:last-child { border-bottom: none; }
        .lg-k { font-size: 0.76rem; color: var(--texto-suave); font-weight: 500; min-width: 148px; }
        .lg-v { font-size: 0.88rem; color: var(--texto); font-weight: 400; flex: 1; }

        .lg-tabla { width: 100%; border-collapse: collapse; margin: 18px 0 8px; }
        .lg-tabla th { text-align: left; padding: 12px 14px; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--texto-suave); border-bottom: 2px solid var(--marino); }
        .lg-tabla td { padding: 14px; border-bottom: 1px solid var(--borde); vertical-align: top; font-size: 0.84rem; color: var(--texto-medio); font-weight: 300; line-height: 1.7; }
        .lg-tabla td:first-child { font-weight: 600; color: var(--texto); white-space: nowrap; }
        @media (max-width: 700px) {
          .lg-tabla thead { display: none; }
          .lg-tabla tr { display: block; border-bottom: 1px solid var(--borde); padding: 14px 0; }
          .lg-tabla td { display: block; border: none; padding: 3px 0; }
        }

        .lg-derecho { display: flex; flex-wrap: wrap; gap: 4px 16px; padding: 13px 0; border-bottom: 1px solid var(--borde); }
        .lg-derecho-k { font-size: 0.86rem; font-weight: 700; color: var(--marino); min-width: 190px; }
        .lg-derecho-v { font-size: 0.86rem; color: var(--texto-medio); font-weight: 300; line-height: 1.75; flex: 1; }
      `}</style>

      <Navbar />

      <main style={{ padding: '64px 0 92px' }}>
        <div className="ux-wrap">

          <nav aria-label="breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '30px' }}>
            <a href="/" style={{ fontSize: '0.78rem', color: 'var(--texto-suave)', textDecoration: 'none' }}>Inicio</a>
            <span style={{ color: 'var(--borde)' }}>/</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--texto)', fontWeight: '500' }}>Política de privacidad</span>
          </nav>

          <div className="ux-legal">
            <p className="ux-eti" style={{ marginBottom: '14px' }}>Protección de datos</p>
            <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: '800', letterSpacing: '-0.025em', color: 'var(--texto)', marginBottom: '10px', lineHeight: '1.15' }}>
              Política de Privacidad
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--texto-suave)', fontWeight: '300' }}>
              Última actualización: enero de 2025
            </p>

            <h2 className="lg-h2">1. Responsable del tratamiento</h2>
            <p className="lg-p">
              En cumplimiento del Reglamento (UE) 2016/679 General de Protección de Datos (RGPD) y de la Ley Orgánica 3/2018 de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), se informa de que el responsable del tratamiento de los datos recabados a través de este sitio web es:
            </p>

            <div className="lg-datos">
              {[
                ['Responsable', 'Umbralux'],
                ['Domicilio', 'Carrer de Sant Pau, 42 · 08201 Sabadell (Barcelona)'],
                ['Teléfono', '937 000 000'],
                ['Email de contacto', 'info@toldossabadell.es'],
              ].map(([k, v]) => (
                <div key={k} className="lg-fila">
                  <span className="lg-k">{k}</span>
                  <span className="lg-v">{v}</span>
                </div>
              ))}
            </div>

            <h2 className="lg-h2">2. Qué datos recogemos y para qué</h2>
            <p className="lg-p">
              Los datos personales se recaban exclusivamente a través del formulario de contacto del sitio web y de las comunicaciones que el usuario inicie por teléfono o correo electrónico. No obtenemos datos de terceras fuentes ni elaboramos perfiles.
            </p>

            <table className="lg-tabla">
              <thead>
                <tr>
                  <th style={{ width: '20%' }}>Dato</th>
                  <th>Finalidad</th>
                  <th style={{ width: '28%' }}>Base legal</th>
                </tr>
              </thead>
              <tbody>
                {tratamientos.map(([d, f, b]) => (
                  <tr key={d}>
                    <td>{d}</td>
                    <td>{f}</td>
                    <td>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p className="lg-p">
              Si la solicitud deriva en la contratación de una instalación, la base legal pasa a ser la ejecución del contrato o la aplicación de medidas precontractuales (art. 6.1.b RGPD), y el cumplimiento de obligaciones legales de facturación y garantía (art. 6.1.c RGPD).
            </p>

            <h2 className="lg-h2">3. Cuánto tiempo conservamos los datos</h2>
            <p className="lg-p">
              Las solicitudes de presupuesto que no derivan en contrato se conservan durante un máximo de <strong>doce meses</strong> desde el último contacto, tras los cuales se suprimen.
            </p>
            <p className="lg-p">
              Cuando existe relación contractual, los datos se conservan mientras dure dicha relación y, a continuación, durante los plazos de prescripción legalmente previstos en materia fiscal, contable y de garantía del producto.
            </p>

            <h2 className="lg-h2">4. A quién comunicamos los datos</h2>
            <p className="lg-p">
              No cedemos datos personales a terceros salvo obligación legal. Tampoco realizamos transferencias internacionales fuera del Espacio Económico Europeo.
            </p>
            <p className="lg-p">
              Intervienen como encargados del tratamiento nuestros proveedores de alojamiento web y de correo electrónico, que acceden a los datos únicamente para prestar dicho servicio y con los que existe el correspondiente contrato de encargo conforme al artículo 28 del RGPD.
            </p>

            <h2 className="lg-h2">5. Tus derechos</h2>
            <p className="lg-p">
              Como titular de los datos puedes ejercer en cualquier momento los siguientes derechos:
            </p>

            <div style={{ margin: '18px 0 20px', borderTop: '1px solid var(--borde)' }}>
              {derechos.map(([k, v]) => (
                <div key={k} className="lg-derecho">
                  <span className="lg-derecho-k">{k}</span>
                  <span className="lg-derecho-v">{v}</span>
                </div>
              ))}
            </div>

            <p className="lg-p">
              Para ejercerlos basta con enviar un correo a{' '}
              <a href="mailto:info@toldossabadell.es">info@toldossabadell.es</a> o un escrito a nuestra dirección postal, indicando el derecho que deseas ejercer y adjuntando copia de un documento que acredite tu identidad. Responderemos en el plazo máximo de un mes.
            </p>
            <p className="lg-p">
              Si consideras que el tratamiento no se ajusta a la normativa, tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos en{' '}
              <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">www.aepd.es</a>.
            </p>

            <h2 className="lg-h2">6. Seguridad de la información</h2>
            <p className="lg-p">
              Aplicamos las medidas técnicas y organizativas apropiadas para garantizar un nivel de seguridad adecuado al riesgo, evitando la alteración, pérdida, tratamiento o acceso no autorizado a los datos, teniendo en cuenta el estado de la tecnología, la naturaleza de los datos almacenados y los riesgos a los que están expuestos.
            </p>

            <h2 className="lg-h2">7. Cookies</h2>
            <p className="lg-p">
              Este sitio web utiliza únicamente cookies técnicas necesarias para su correcto funcionamiento, que están exentas del deber de consentimiento previo conforme al artículo 22.2 de la LSSICE. No empleamos cookies publicitarias ni de elaboración de perfiles de terceros.
            </p>

            <h2 className="lg-h2">8. Menores de edad</h2>
            <p className="lg-p">
              Los servicios de este sitio web están dirigidos a mayores de edad. No recabamos de forma consciente datos de menores de 14 años. Si detectamos que se han facilitado datos de un menor sin el consentimiento de sus tutores, procederemos a su supresión inmediata.
            </p>

            <h2 className="lg-h2">9. Cambios en esta política</h2>
            <p className="lg-p">
              Esta Política de Privacidad puede modificarse para adaptarla a novedades legislativas o a cambios en nuestra forma de trabajar. Cualquier modificación se publicará en esta misma página, indicando la fecha de actualización en la cabecera.
            </p>

          </div>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  )
}