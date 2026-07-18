import type { APIRoute } from 'astro';
import { supabase } from '@/lib/supabase';
import crypto from 'crypto';

interface WebhookPayload {
  provider: 'mercadopago' | 'flow' | 'webpay';
  data: any;
  signature?: string;
}

function verifyMercadoPagoSignature(payload: string, signature: string, secret: string): boolean {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
}

function verifyFlowSignature(payload: string, signature: string, secret: string): boolean {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
}

async function handleMercadoPagoWebhook(data: any) {
  const { type, data: mpData } = data;
  
  if (type === 'payment') {
    const paymentId = mpData.id;
    
    const response = await fetch(
      `https://api.mercadopago.com/v1/payments/${paymentId}`,
      {
        headers: {
          'Authorization': `Bearer ${import.meta.env.MERCADOPAGO_ACCESS_TOKEN}`,
        },
      }
    );
    
    const payment = await response.json();
    
    if (payment.external_reference) {
      const orderNumber = payment.external_reference;
      const status = payment.status === 'approved' ? 'paid' : 'failed';
      const orderStatus = payment.status === 'approved' ? 'paid' : 'failed';
      
      const { error } = await supabase
        .from('orders')
        .update({
          payment_status: status,
          status: orderStatus,
          payment_id: paymentId,
          authorization_code: payment.authorization_code?.toString(),
          payment_type: payment.payment_type_id,
          installments: payment.installments,
          card_last_four: payment.card?.last_four_digits,
          response_code: payment.status_detail,
          updated_at: new Date().toISOString(),
        })
        .eq('order_number', orderNumber);
      
      if (error) {
        console.error('Error updating order from Mercado Pago webhook:', error);
        throw error;
      }
      
      if (payment.status === 'approved') {
        await sendConfirmationEmail(orderNumber);
      }
    }
  }
}

async function handleFlowWebhook(data: any) {
  const { commerceOrder, status, flowOrder, amount, currency } = data;
  
  if (!commerceOrder) return;
  
  const orderNumber = commerceOrder;
  const isApproved = status === 2;
  
  const { error } = await supabase
    .from('orders')
    .update({
      payment_status: isApproved ? 'paid' : 'failed',
      status: isApproved ? 'paid' : 'failed',
      payment_id: flowOrder?.toString(),
      authorization_code: flowOrder?.toString(),
      response_code: status?.toString(),
      updated_at: new Date().toISOString(),
    })
    .eq('order_number', orderNumber);
  
  if (error) {
    console.error('Error updating order from Flow webhook:', error);
    throw error;
  }
  
  if (isApproved) {
    await sendConfirmationEmail(orderNumber);
  }
}

async function handleWebpayWebhook(data: any) {
  const { token, buyOrder, status, authorizationCode, paymentTypeCode, responseCode } = data;
  
  if (!buyOrder) return;
  
  const isAuthorized = status === 'AUTHORIZED';
  
  const { error } = await supabase
    .from('orders')
    .update({
      payment_status: isAuthorized ? 'paid' : 'failed',
      status: isAuthorized ? 'paid' : 'failed',
      payment_id: token,
      authorization_code: authorizationCode,
      payment_type: paymentTypeCode,
      response_code: responseCode?.toString(),
      updated_at: new Date().toISOString(),
    })
    .eq('order_number', buyOrder);
  
  if (error) {
    console.error('Error updating order from Webpay webhook:', error);
    throw error;
  }
  
  if (isAuthorized) {
    await sendConfirmationEmail(buyOrder);
  }
}

async function sendConfirmationEmail(orderNumber: string) {
  let res: Response | null = null;
  try {
    const { data: order } = await supabase
      .from('orders')
      .select('*')
      .eq('order_number', orderNumber)
      .single();
    
    if (!order) return;
    
    console.log('Confirmation email would be sent to:', order.customer_email, 'for order:', orderNumber);
    
    const resendApiKey = import.meta.env.RESEND_API_KEY;
    if (resendApiKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Teddy Bear Shop <pedidos@teddybearshop.cl>',
          to: [order.customer_email],
          subject: `Confirmación de pedido ${orderNumber} - Teddy Bear Shop`,
          html: `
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
                  <p style="color: #64748b; margin: 0;">Tu peluche personalizado está en camino</p>
                </div>
                
                <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                  <h2 style="color: #0369a1; margin: 0 0 16px; font-size: 20px;">¡Pedido confirmado! 🎉</h2>
                  <p style="margin: 0 0 16px;">Hola <strong>${order.customer_name}</strong>,</p>
                  <p style="margin: 0 0 16px;">Tu pago ha sido procesado exitosamente. Aquí están los detalles de tu pedido:</p>
                  
                  <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
                    <tr>
                      <td style="padding: 8px 0; color: #64748b;">Número de pedido</td>
                      <td style="padding: 8px 0; text-align: right; font-weight: 600; color: #2563eb;">${orderNumber}</td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; color: #64748b;">Total pagado</td>
                      <td style="padding: 8px 0; text-align: right; font-weight: 700; font-size: 18px; color: #10b981;">$${order.total_clp.toLocaleString('es-CL')}</td>
                    </tr>
                    <tr>
                      <td style="padding: 8px 0; color: #64748b;">Método de pago</td>
                      <td style="padding: 8px 0; text-align: right; color: #334155;">${order.payment_method === 'webpay' ? 'Webpay Plus (Transbank)' : order.payment_method === 'mercadopago' ? 'Mercado Pago' : order.payment_method === 'transfer' ? 'Transferencia bancaria' : order.payment_method}</td>
                    </tr>
                  </table>
                </div>
                
                <div style="background: #f8fafc; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                  <h3 style="color: #1e293b; margin: 0 0 16px; font-size: 16px;">Dirección de envío</h3>
                  <p style="margin: 0 0 8px; color: #334155;">${order.customer_name}</p>
                  <p style="margin: 0 0 8px; color: #334155;">${order.shipping_address}</p>
                  <p style="margin: 0; color: #334155;">${order.shipping_city}, ${order.shipping_region}</p>
                  ${order.shipping_commune ? `<p style="margin: 8px 0 0; color: #334155;">${order.shipping_commune}</p>` : ''}
                </div>
                
                <p style="color: #64748b; font-size: 14px; text-align: center;">
                  Tu peluche llegará en 3-5 días hábiles. Puedes ver el estado de tu pedido en 
                  <a href="${import.meta.env.SITE_URL || 'https://teddybearshop.cl'}/pedido/${orderNumber}" style="color: #2563eb;">tu panel de pedidos</a>.
                </p>
                
                <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;">
                
                <p style="color: #94a3b8; font-size: 12px; text-align: center; margin: 0;">
                  Teddy Bear Shop · Peluches personalizados con mensaje de voz<br>
                  ¿Dudas? Escríbenos a hola@teddybearshop.cl
                </p>
              </div>
            </body>
            </html>
          `,
        }),
      });
      
      if (!res?.ok) {
        console.error('Failed to send email via Resend:', await res?.text());
      }
    }
  } catch (error) {
    console.error('Error sending confirmation email:', error);
  }
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const rawBody = await request.text();
    const headers = request.headers;
    
    const provider = headers.get('x-webhook-provider') as 'mercadopago' | 'flow' | 'webpay' | null;
    const signature = headers.get('x-signature') || headers.get('x-flow-signature') || '';
    
    let payload: any;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON payload' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    if (provider === 'mercadopago') {
      const secret = import.meta.env.MERCADOPAGO_WEBHOOK_SECRET;
      if (secret && signature) {
        const isValid = verifyMercadoPagoSignature(rawBody, signature, secret);
        if (!isValid) {
          return new Response(JSON.stringify({ error: 'Invalid signature' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
          });
        }
      }
      await handleMercadoPagoWebhook(payload);
    } else if (provider === 'flow') {
      const secret = import.meta.env.FLOW_WEBHOOK_SECRET;
      if (secret && signature) {
        const isValid = verifyFlowSignature(rawBody, signature, secret);
        if (!isValid) {
          return new Response(JSON.stringify({ error: 'Invalid signature' }), {
            status: 401,
            headers: { 'Content-Type': 'application/json' }
          });
        }
      }
      await handleFlowWebhook(payload);
    } else if (provider === 'webpay') {
      await handleWebpayWebhook(payload);
    } else {
      return new Response(JSON.stringify({ error: 'Unknown provider' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
    
  } catch (error) {
    console.error('Webhook error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};