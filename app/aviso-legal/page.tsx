import type { Metadata } from 'next'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export const metadata: Metadata = {
  title: 'Aviso Legal | Umbralux · Toldos en Sabadell',
  description: 'Aviso legal de Umbralux. Titular del sitio web, condiciones de uso y propiedad intelectual.',
  robots: { index: false, follow: true },
}

export default function AvisoLegal() {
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
        .ux-legal { max-width: 780px; }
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
      `}</style>

      <Navbar />

      <main style={{ padding: '64px 0 92px' }}>
        <div className="ux-wrap">

          <nav aria-label="breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '30px' }}>
            <a href="/" style={{ fontSize: '0.78rem', color: 'var(--texto-suave)', textDecoration: 'none' }}>Inicio</a>
            <span style={{ color: 'var(--borde)' }}>/</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--texto)', fontWeight: '500' }}>Aviso legal</span>
          </nav>

          <div className="ux-legal">
            <p className="ux-eti" style={{ marginBottom: '14px' }}>Información legal</p>
            <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: '800', letterSpacing: '-0.025em', color: 'var(--texto)', marginBottom: '10px', lineHeight: '1.15' }}>
              Aviso Legal
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--texto-suave)', fontWeight: '300' }}>
              Última actualización: enero de 2025
            </p>

            <h2 className="lg-h2">1. Datos identificativos del titular</h2>
            <p className="lg-p">
              En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSICE), se ponen a disposición del usuario los siguientes datos de identificación del titular de este sitio web:
            </p>

            <div className="lg-datos">
              {[
                ['Denominación', 'Umbralux'],
                ['Actividad', 'Fabricación e instalación de toldos, pérgolas y sistemas de protección solar'],
                ['Domicilio', 'Carrer de Sant Pau, 42 · 08201 Sabadell (Barcelona)'],
                ['Teléfono', '937 000 000'],
                ['Correo electrónico', 'info@toldossabadell.es'],
                ['Sitio web', 'www.toldossabadell.es'],
              ].map(([k, v]) => (
                <div key={k} className="lg-fila">
                  <span className="lg-k">{k}</span>
                  <span className="lg-v">{v}</span>
                </div>
              ))}
            </div>

            <h2 className="lg-h2">2. Objeto y ámbito de aplicación</h2>
            <p className="lg-p">
              El presente Aviso Legal regula el acceso, la navegación y el uso del sitio web www.toldossabadell.es, así como los contenidos y servicios que se ponen a disposición de los usuarios a través del mismo.
            </p>
            <p className="lg-p">
              El acceso al sitio web atribuye la condición de usuario e implica la aceptación plena y sin reservas de todas las disposiciones incluidas en este Aviso Legal en la versión publicada en el momento del acceso. El titular se reserva el derecho a modificar en cualquier momento y sin aviso previo tanto los contenidos del sitio web como las presentes condiciones.
            </p>

            <h2 className="lg-h2">3. Condiciones de uso</h2>
            <p className="lg-p">
              El usuario se compromete a hacer un uso diligente del sitio web y de los contenidos y servicios accesibles desde él, y a no emplearlos para la realización de actividades contrarias a la ley, a la moral, a las buenas costumbres o al orden público.
            </p>
            <p className="lg-p">
              Queda expresamente prohibida la introducción de virus o de cualquier otro elemento que pueda dañar, inutilizar o sobrecargar el sitio web, así como el uso de sistemas automatizados de extracción de datos sin autorización expresa del titular.
            </p>

            <h3 className="lg-h3">3.1 Información sobre productos y precios</h3>
            <p className="lg-p">
              Los precios y características de producto que figuran en este sitio web tienen carácter orientativo y no constituyen oferta vinculante. El precio definitivo de cualquier instalación se establece siempre mediante presupuesto individualizado y por escrito, elaborado tras la visita técnica y aceptado expresamente por el cliente.
            </p>

            <h2 className="lg-h2">4. Propiedad intelectual e industrial</h2>
            <p className="lg-p">
              Todos los contenidos de este sitio web —incluyendo, con carácter enunciativo y no limitativo, textos, fotografías, gráficos, imágenes, iconos, marcas, nombres comerciales, diseño gráfico y código fuente— son titularidad de Umbralux o de terceros que han autorizado su utilización, y se encuentran protegidos por la normativa nacional e internacional en materia de propiedad intelectual e industrial.
            </p>
            <p className="lg-p">
              Queda prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra forma de explotación de los contenidos, total o parcial, sin autorización previa y por escrito del titular. El acceso al sitio web no otorga al usuario ningún derecho de propiedad sobre los mismos.
            </p>

            <h2 className="lg-h2">5. Exclusión de responsabilidad</h2>

            <h3 className="lg-h3">5.1 Disponibilidad del servicio</h3>
            <p className="lg-p">
              El titular no garantiza la inexistencia de interrupciones o errores en el acceso al sitio web ni la disponibilidad continuada del mismo, si bien realizará sus mejores esfuerzos por evitarlos y, cuando sea razonablemente posible, advertirá previamente de las interrupciones programadas.
            </p>

            <h3 className="lg-h3">5.2 Enlaces a terceros</h3>
            <p className="lg-p">
              Este sitio web puede incluir enlaces a páginas de terceros. El titular no asume responsabilidad alguna sobre los contenidos, servicios o políticas de privacidad de dichos sitios, cuyo acceso se realiza bajo la exclusiva responsabilidad del usuario.
            </p>

            <h3 className="lg-h3">5.3 Contenidos del sitio</h3>
            <p className="lg-p">
              El titular procura que la información publicada sea exacta y esté actualizada, pero no garantiza la ausencia de errores tipográficos o de contenido. En caso de detectar alguno, se agradece su comunicación a{' '}
              <a href="mailto:info@toldossabadell.es">info@toldossabadell.es</a>.
            </p>

            <h2 className="lg-h2">6. Protección de datos personales</h2>
            <p className="lg-p">
              El tratamiento de los datos personales facilitados a través de este sitio web se rige por lo dispuesto en nuestra{' '}
              <a href="/politica-privacidad">Política de Privacidad</a>, que forma parte integrante del presente Aviso Legal y que el usuario declara conocer y aceptar.
            </p>

            <h2 className="lg-h2">7. Legislación aplicable y jurisdicción</h2>
            <p className="lg-p">
              Las presentes condiciones se rigen por la legislación española. Para la resolución de cualquier controversia derivada del acceso o uso de este sitio web, las partes se someten a los Juzgados y Tribunales de Sabadell, salvo que la normativa de consumidores y usuarios establezca un fuero distinto de carácter imperativo.
            </p>

          </div>
        </div>
      </main>

      {/* FOOTER */}

      <Footer />
    </>
  )
}