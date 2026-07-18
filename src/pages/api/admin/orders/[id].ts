import type { APIRoute } from 'astro';
import { supabase } from '@/lib/supabase';

const ADMIN_SECRET = import.meta.env.ADMIN_SECRET;

export const PATCH: APIRoute = async ({ request, cookies, params }) => {
  try {
    const session = cookies.get('admin_session');
    if (!session || session.value !== ADMIN_SECRET) {
      return new Response(JSON.stringify({ error: 'No autorizado' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const { id } = params;
    if (!id) {
      return new Response(JSON.stringify({ error: 'ID de pedido requerido' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const body = await request.json();
    const { status, notes } = body;

    if (!status) {
      return new Response(JSON.stringify({ error: 'Status requerido' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const validStatuses = ['pending', 'payment_pending', 'audio_pending', 'audio_uploaded', 'processing', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return new Response(JSON.stringify({ error: 'Status inválido' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const updateData: Record<string, string> = { status, updated_at: new Date().toISOString() };
    if (notes !== undefined) {
      updateData.notes = notes;
    }

    const { data, error } = await supabase
      .from('orders')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Error updating order:', error);
      return new Response(JSON.stringify({ error: 'Error al actualizar el pedido' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ success: true, order: data }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Admin API Error:', error);
    return new Response(JSON.stringify({ error: 'Error interno del servidor' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
