import nodemailer from 'nodemailer'

export async function POST(request: Request) {
  try {
    const { nombre, telefono, email, tipo, mensaje, privacidad } = await request.json()

    if (!nombre || !telefono || !privacidad) {
      return Response.json({ error: 'Faltan campos obligatorios' }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: `"Web Umbralux" <${process.env.SMTP_USER}>`,
      to: process.env.EMAIL_DESTINO,
      replyTo: email || undefined,
      subject: `Nuevo presupuesto toldos Sabadell — ${nombre}`,
      html: `
        <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1a3a5c; padding: 24px; border-radius: 12px 12px 0 0;">
            <h1 style="color: #fff; font-size: 1.1rem; margin: 0;">
              Nueva solicitud de presupuesto — Umbralux Toldos Sabadell
            </h1>
          </div>
          <div style="background: #f8f9fc; padding: 32px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 12px 0; color: #718096; font-size: 0.85rem; width: 130px; font-weight: 600;">Nombre</td>
                <td style="padding: 12px 0; color: #1a202c; font-weight: 500;">${nombre}</td>
              </tr>
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 12px 0; color: #718096; font-size: 0.85rem; font-weight: 600;">Teléfono</td>
                <td style="padding: 12px 0;"><a href="tel:${telefono}" style="color: #e8a020; font-weight: 700;">${telefono}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 12px 0; color: #718096; font-size: 0.85rem; font-weight: 600;">Email</td>
                <td style="padding: 12px 0; color: #1a202c;">${email || 'No indicado'}</td>
              </tr>
              <tr style="border-bottom: 1px solid #e2e8f0;">
                <td style="padding: 12px 0; color: #718096; font-size: 0.85rem; font-weight: 600;">Tipo de toldo</td>
                <td style="padding: 12px 0; color: #1a202c;">${tipo || 'No especificado'}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; color: #718096; font-size: 0.85rem; font-weight: 600; vertical-align: top;">Mensaje</td>
                <td style="padding: 12px 0; color: #1a202c; line-height: 1.6;">${mensaje ? mensaje.replace(/\n/g, '<br>') : 'Sin mensaje'}</td>
              </tr>
            </table>
          </div>
        </div>
      `,
    })

    return Response.json({ ok: true }, { status: 200 })
  } catch (error) {
    console.error('Error SMTP Umbralux:', error)
    return Response.json({ error: 'Error al enviar' }, { status: 500 })
  }
}