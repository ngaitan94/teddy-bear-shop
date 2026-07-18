import { CartProvider } from '@/lib/cart'
import { CartDrawerProvider } from '@/lib/cartDrawer'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <CartDrawerProvider>
        {children}
      </CartDrawerProvider>
    </CartProvider>
  )
}