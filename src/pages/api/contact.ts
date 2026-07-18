import type { APIRoute } from 'astro';
import { supabase } from '@/lib/supabase';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  orderNumber?: string;
  message: string;
}

async function sendContactEmail(data: ContactFormData) {
  const resendApiKey = import.meta.env.RESEND_API_KEY;
  const contactEmail = import.meta.env.CONTACT_EMAIL || 'hola@teddybearshop.cl';
  
  if (!resendApiKey) {
    console.log('[Contact] RESEND_API_KEY not configured, logging only:', data);
    return { success: true, mocked: true };
  }

  const subjectLabels: Record<string, string> = {
    'general': 'Consulta general',
    'order': 'Consulta sobre pedido',
    'customization': 'Personalización',
    'shipping': 'Envíos y entregas',
    'returns': 'Devoluciones y cambios',
    'other': 'Otro'
  };

  const subjectLabel = subjectLabels[data.subject] || data.subject;

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: #fff; border-radius: 16px; padding: 40px; border: 1px solid #e2e8f0;">
        <div style="text-align: center; margin-bottom: 32px;">
          <h1 style="font-family: 'Rubik', sans-serif; color: #2563eb; margin: 0 0 8px; font-size: 28px;">Teddy Bear Shop</h1>
          <p style="color: #64748b; margin: 0;">Nuevo mensaje de contacto</p>
        </div>
        
        <div style="background: #f8fafc; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h2 style="color: #1e293b; margin: 0 0 16px; font-size: 18px;">Datos del remitente</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #64748b; width: 120px;">Nombre</td>
              <td style="padding: 8px 0; font-weight: 600; color: #334155;">${data.name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;">Email</td>
              <td style="padding: 8px 0; font-weight: 600; color: #334155;"><a href="mailto:${data.email}" style="color: #2563eb; text-decoration: none;">${data.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;">Asunto</td>
              <td style="padding: 8px 0; font-weight: 600; color: #334155;">${subjectLabel}</td>
            </tr>
            ${data.orderNumber ? `
            <tr>
              <td style="padding: 8px 0; color: #64748b;">N° Pedido</td>
              <td style="padding: 8px 0; font-weight: 600; color: #2563eb;">${data.orderNumber}</td>
            </tr>
            ` : ''}
          </table>
        </div>
        
        <div style="background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px;">
          <h3 style="color: #1e293b; margin: 0 0 16px; font-size: 16px;">Mensaje</h3>
          <p style="margin: 0; white-space: pre-wrap; color: #334155;">${data.message}</p>
        </div>
        
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;">
        
        <p style="color: #94a3b8; font-size: 12px; text-align: center; margin: 0;">
          Este mensaje fue enviado desde el formulario de contacto de Teddy Bear Shop
        </p>
      </div>
    </body>
    </html>
  `;

  const textContent = `
Nuevo mensaje de contacto - Teddy Bear Shop

Nombre: ${data.name}
Email: ${data.email}
Asunto: ${subjectLabel}
${data.orderNumber ? `N° Pedido: ${data.orderNumber}` : ''}

Mensaje:
${data.message}

---
Enviado desde el formulario de contacto de Teddy Bear Shop
  `.trim();

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Teddy Bear Shop <contacto@teddybearshop.cl>',
      to: [contactEmail],
      replyTo: data.email,
      subject: `[Contacto] ${subjectLabel} - ${data.name}`,
      html: htmlContent,
      text: textContent,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Resend API error:', response.status, errorText);
    throw new Error(`Failed to send email: ${response.status}`);
  }

  return { success: true, mocked: false };
}

async function createContactTicket(data: ContactFormData) {
  try {
    const { error } = await supabase
      .from('contact_messages')
      .insert({
        name: data.name,
        email: data.email,
        subject: data.subject,
        order_number: data.orderNumber || null,
        message: data.message,
        status: 'new',
        created_at: new Date().toISOString(),
      });
    
    if (error) {
      console.error('Error saving contact message to DB:', error);
    }
  } catch (error) {
    console.error('Error creating contact ticket:', error);
  }
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { name, email, subject, orderNumber, message } = body;

    if (!name || !email || !subject || !message) {
      return new Response(JSON.stringify({ error: 'Faltan campos requeridos' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(JSON.stringify({ error: 'Email inválido' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const data: ContactFormData = { name, email, subject, orderNumber, message };

    const [emailResult] = await Promise.allSettled([
      sendContactEmail(data),
      createContactTicket(data),
    ]);

    if (emailResult.status === 'rejected') {
      console.error('Failed to send contact email:', emailResult.reason);
    }

    return new Response(JSON.stringify({ 
      success: true,
      message: 'Mensaje enviado correctamente. Te responderemos a la brevedad.'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Contact API Error:', error);
    return new Response(JSON.stringify({ error: 'Error interno del servidor' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};