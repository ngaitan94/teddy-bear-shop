import type { APIRoute } from 'astro';
import { WebpayPlus } from 'transbank-sdk';
import { Options, Environment } from 'transbank-sdk';
import { supabase } from '@/lib/supabase';

export const POST: APIRoute = async ({ request, url }) => {
  try {
    const body = await request.json();
    const { orderNumber } = body;

    if (!orderNumber) {
      return new Response(JSON.stringify({ error: 'Número de orden requerido' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .select('*')
      .eq('order_number', orderNumber)
      .single();

    if (orderError || !order) {
      return new Response(JSON.stringify({ error: 'Orden no encontrada' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (order.payment_status === 'paid') {
      return new Response(JSON.stringify({ error: 'La orden ya está pagada' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!import.meta.env.TRANSBANK_COMMERCE_CODE || !import.meta.env.TRANSBANK_API_KEY) {
      return new Response(JSON.stringify({ error: 'Transbank no configurado' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    const commerceCode = import.meta.env.TRANSBANK_COMMERCE_CODE;
    const apiKey = import.meta.env.TRANSBANK_API_KEY;
    const environment = import.meta.env.TRANSBANK_ENVIRONMENT === 'production' 
      ? Environment.Production 
      : Environment.Integration;

    const returnUrl = `${url.origin}/pago/confirmacion?order=${orderNumber}`;

    const tx = new WebpayPlus.Transaction(new Options(commerceCode, apiKey, environment));
    
    const buyOrder = orderNumber;
    const sessionId = orderNumber;
    const amount = Math.round(order.total_clp);

    const createResponse = await tx.create(buyOrder, sessionId, amount, returnUrl);

    const { error: updateError } = await supabase
      .from('orders')
      .update({ 
        payment_id: createResponse.token,
        payment_method: 'webpay',
        payment_status: 'pending'
      })
      .eq('order_number', orderNumber);

    if (updateError) {
      console.error('Error updating order with token:', updateError);
    }

    return new Response(JSON.stringify({
      success: true,
      token: createResponse.token,
      url: createResponse.url
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Webpay init error:', error);
    return new Response(JSON.stringify({ 
      error: 'Error al iniciar transacción Webpay',
      details: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};