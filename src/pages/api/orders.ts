import type { APIRoute } from 'astro';
import { supabase } from '@/lib/supabase';
import { WebpayPlus } from 'transbank-sdk';
import { Options, Environment } from 'transbank-sdk';

export const POST: APIRoute = async ({ request, url }) => {
  try {
    const body = await request.json();
    const { items, customer, notes, paymentMethod } = body;

    // Validaciones básicas
    if (!items || items.length === 0) {
      return new Response(JSON.stringify({ error: 'El carrito está vacío' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!customer || !customer.email || !customer.firstName || !customer.lastName) {
      return new Response(JSON.stringify({ error: 'Datos de cliente incompletos' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Generar número de orden
    const orderNumber = 'TB-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();

    // Calcular totales
    const subtotal = items.reduce((sum: number, item: any) => sum + item.unitPrice * item.quantity, 0);
    const shipping = subtotal >= 50000 ? 0 : 4990;
    const total = subtotal + shipping;

    let paymentUrl: string | null = null;
    let paymentToken: string | null = null;

    // Crear transacción Webpay si es el método seleccionado
    if (paymentMethod === 'webpay') {
      if (!import.meta.env.TRANSBANK_COMMERCE_CODE || !import.meta.env.TRANSBANK_API_KEY) {
        return new Response(JSON.stringify({ error: 'Transbank no configurado - falta credenciales' }), {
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
      
      const createResponse = await tx.create(orderNumber, orderNumber, Math.round(total), returnUrl);
      
      paymentUrl = createResponse.url;
      paymentToken = createResponse.token;
    }

    // Crear orden en Supabase
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        order_number: orderNumber,
        status: paymentMethod === 'webpay' ? 'payment_pending' : 'pending',
        customer_name: `${customer.firstName} ${customer.lastName}`,
        customer_email: customer.email,
        customer_phone: customer.phone,
        shipping_address: customer.address,
        shipping_region: customer.region,
        shipping_city: customer.city,
        shipping_commune: customer.commune,
        shipping_cost: shipping,
        subtotal_clp: subtotal,
        total_clp: total,
        payment_method: paymentMethod,
        payment_status: paymentMethod === 'transfer' ? 'pending' : 'pending',
        payment_id: paymentToken,
        notes: notes || null
      })
      .select()
      .single();

    if (orderError) {
      console.error('Error creating order:', orderError);
      return new Response(JSON.stringify({ error: 'Error al crear el pedido' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Crear items de la orden
    const orderItems = items.map((item: any) => ({
      order_id: order.id,
      product_id: item.productId,
      variant_id: item.variantId,
      packaging_id: item.packagingId,
      quantity: item.quantity,
      unit_price_clp: item.unitPrice
    }));

    const { data: createdItems, error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)
      .select();

    if (itemsError) {
      console.error('Error creating order items:', itemsError);
    }

    // Si hay URLs de audio, crear registros de audio_messages
    if (createdItems) {
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.audioUrl) {
          const audioUrl = new URL(item.audioUrl);
          const storagePath = audioUrl.pathname.split('/audio_messages/')[1]?.split('?')[0];
          
          if (storagePath && createdItems[i]) {
            await supabase
              .from('audio_messages')
              .insert({
                order_item_id: createdItems[i].id,
                storage_path: storagePath,
                duration_seconds: item.audioDuration || 0,
                file_size_bytes: 0,
                mime_type: 'audio/webm'
              });
          }
        }
      }
    }

    // Guardar en localStorage para la página de confirmación (demo)
    // En producción esto vendría de la BD
    const orderForStorage = {
      orderNumber,
      items: items.map((item: any) => ({
        name: item.productName || 'Producto',
        variant: item.variantName || 'Estándar',
        packaging: item.packagingName || 'Básica',
        qty: item.quantity,
        price: item.unitPrice,
        audio: !!item.audioUrl,
        audioDuration: item.audioDuration
      })),
      subtotal,
      shipping,
      total,
      customer
    };

    return new Response(JSON.stringify({ 
      success: true, 
      orderNumber,
      orderId: order.id,
      total,
      paymentUrl,
      paymentToken,
      mercadoPagoUrl: paymentMethod === 'mercadopago' ? `/api/payments/mercadopago/init?order=${orderNumber}` : null
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('API Error:', error);
    return new Response(JSON.stringify({ error: 'Error interno del servidor' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};