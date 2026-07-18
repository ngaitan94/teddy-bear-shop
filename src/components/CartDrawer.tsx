import { useCart, formatPriceCLP } from '@/lib/cart'
import { useCartDrawer } from '@/lib/cartDrawer'
import { useEffect } from 'react'
import './CartDrawer.css'

export default function CartDrawer() {
  const { isOpen, closeCart, openCart } = useCartDrawer()
  const { items, removeItem, updateQuantity, subtotal, totalItems, clearCart } = useCart()

  useEffect(() => {
    const handleCartOpen = () => openCart()
    window.addEventListener('cart:open', handleCartOpen)
    return () => window.removeEventListener('cart:open', handleCartOpen)
  }, [openCart])

  if (!isOpen) return null

  const shippingCost = subtotal >= 50000 ? 0 : 4990
  const total = subtotal + shippingCost

  return (
    <div className="cart-drawer-overlay" onClick={closeCart} aria-hidden="true">
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Carrito de compras">
        <div className="cart-drawer-header">
          <h2 className="cart-drawer-title">Tu carrito ({totalItems})</h2>
          <button className="cart-drawer-close" onClick={closeCart} aria-label="Cerrar carrito">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="cart-drawer-content">
          {items.length === 0 ? (
            <div className="cart-empty">
              <svg className="cart-empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
              <p className="cart-empty-text">Tu carrito está vacío</p>
              <p className="cart-empty-hint">Agrega peluches para empezar</p>
            </div>
          ) : (
            <ul className="cart-items" role="list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
                      <circle cx="12" cy="12" r="10"/>
                      <circle cx="9" cy="10" r="1.5" fill="currentColor" stroke="none"/>
                      <circle cx="15" cy="10" r="1.5" fill="currentColor" stroke="none"/>
                      <path d="M8 14c0 0 1.5 3 4 3s4-3 4-3" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.productName}</h3>
                    <p className="cart-item-variant">{item.variantName}</p>
                    <p className="cart-item-packaging">{item.packagingName}</p>
                    {item.audioUrl && (
                      <span className="cart-item-audio-badge">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/>
                        </svg>
                        Mensaje grabado
                      </span>
                    )}
                    <div className="cart-item-controls">
                      <div className="quantity-selector">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label="Disminuir cantidad"
                          disabled={item.quantity <= 1}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="5" y1="12" x2="19" y2="12"/>
                          </svg>
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Aumentar cantidad"
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="12" y1="5" x2="12" y2="19"/>
                            <line x1="5" y1="12" x2="19" y2="12"/>
                          </svg>
                        </button>
                      </div>
                      <button
                        className="cart-item-remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Eliminar ${item.productName}`}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6"/>
                          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-price">
                    {formatPriceCLP((item.variantPrice + item.packagingPrice) * item.quantity)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal ({totalItems} items)</span>
                <span>{formatPriceCLP(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Envío</span>
                <span>{shippingCost === 0 ? 'Gratis' : formatPriceCLP(shippingCost)}</span>
              </div>
              {shippingCost > 0 && (
                <p className="shipping-hint">Envío gratis en compras sobre $50.000</p>
              )}
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>{formatPriceCLP(total)}</span>
              </div>
            </div>
            <button
              className="cart-checkout-btn"
              onClick={() => {
                closeCart()
                window.location.href = '/checkout'
              }}
            >
              Ir a pagar
            </button>
            <button
              className="cart-clear-btn"
              onClick={clearCart}
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}