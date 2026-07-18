import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY env vars')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Tables = {
  products: {
    id: string
    slug: string
    name: string
    description: string
    price_clp: number
    image_url: string
    category: string
    is_active: boolean
    created_at: string
    updated_at: string
  }
  product_variants: {
    id: string
    product_id: string
    name: string
    price_clp: number
    stock: number
    is_active: boolean
    created_at: string
  }
  packaging_options: {
    id: string
    slug: string
    name: string
    description: string
    price_clp: number
    image_url: string | null
    is_active: boolean
    created_at: string
  }
  orders: {
    id: string
    order_number: string
    status: 'pending' | 'payment_pending' | 'audio_pending' | 'audio_uploaded' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
    customer_name: string
    customer_email: string
    customer_phone: string | null
    shipping_address: string
    shipping_region: string
    shipping_city: string
    shipping_commune: string | null
    shipping_cost: number
    subtotal_clp: number
    total_clp: number
    payment_method: string | null
    payment_status: 'pending' | 'paid' | 'failed' | 'refunded'
    payment_id: string | null
    notes: string | null
    created_at: string
    updated_at: string
  }
  order_items: {
    id: string
    order_id: string
    product_id: string
    variant_id: string | null
    packaging_id: string | null
    audio_message_id: string | null
    quantity: number
    unit_price_clp: number
    created_at: string
  }
  audio_messages: {
    id: string
    order_item_id: string
    storage_path: string
    duration_seconds: number
    file_size_bytes: number
    mime_type: string
    created_at: string
  }
}
