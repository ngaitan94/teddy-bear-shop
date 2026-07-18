import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead, n as renderScript } from '../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_weKmNM6D.mjs';
/* empty css                                   */
export { renderers } from '../renderers.mjs';

const $$Carrito = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Carrito \u2014 Teddy Bear Shop", "description": "Revisa tu carrito de compras y procede al pago", "data-astro-cid-vrbpsbwj": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="cart-page" data-astro-cid-vrbpsbwj> <div class="main-wrapper" data-astro-cid-vrbpsbwj> <div class="cart-page-header" data-astro-cid-vrbpsbwj> <h1 data-astro-cid-vrbpsbwj>Tu carrito</h1> <p class="cart-subtitle" data-astro-cid-vrbpsbwj>Revisa tu pedido antes de continuar</p> </div> <div class="cart-page-grid" data-astro-cid-vrbpsbwj> <div class="cart-items-section" data-astro-cid-vrbpsbwj> <ul class="cart-items" id="cart-items-list" role="list" data-astro-cid-vrbpsbwj> <!-- Items se renderizan dinámicamente --> </ul> <div class="cart-empty" id="cart-empty" hidden data-astro-cid-vrbpsbwj> <svg class="cart-empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" data-astro-cid-vrbpsbwj> <path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" data-astro-cid-vrbpsbwj></path> <polyline points="3.27 6.96 12 12.01 20.73 6.96" data-astro-cid-vrbpsbwj></polyline> <line x1="12" y1="22.08" x2="12" y2="12" data-astro-cid-vrbpsbwj></line> </svg> <h2 data-astro-cid-vrbpsbwj>Tu carrito está vacío</h2> <p data-astro-cid-vrbpsbwj>Parece que aún no has agregado ningún peluche</p> <a href="/peluches" class="btn btn-primary" data-astro-cid-vrbpsbwj>Ir a comprar</a> </div> </div> <aside class="cart-summary-section" data-astro-cid-vrbpsbwj> <div class="cart-summary-card" id="cart-summary" hidden data-astro-cid-vrbpsbwj> <h2 data-astro-cid-vrbpsbwj>Resumen del pedido</h2> <div class="summary-rows" data-astro-cid-vrbpsbwj> <div class="summary-row" data-astro-cid-vrbpsbwj> <span data-astro-cid-vrbpsbwj>Subtotal</span> <span id="summary-subtotal" data-astro-cid-vrbpsbwj>$0</span> </div> <div class="summary-row" data-astro-cid-vrbpsbwj> <span data-astro-cid-vrbpsbwj>Envío</span> <span id="summary-shipping" data-astro-cid-vrbpsbwj>Calculando...</span> </div> <div class="summary-row summary-total" data-astro-cid-vrbpsbwj> <span data-astro-cid-vrbpsbwj>Total</span> <span id="summary-total" data-astro-cid-vrbpsbwj>$0</span> </div> </div> <p class="shipping-notice" id="shipping-notice" data-astro-cid-vrbpsbwj>Envío gratis en compras sobre $50.000</p> <a href="/checkout" class="btn btn-primary btn-full checkout-btn" id="checkout-btn" data-astro-cid-vrbpsbwj>
Continuar al pago
</a> <p class="secure-checkout" data-astro-cid-vrbpsbwj> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" data-astro-cid-vrbpsbwj> <rect x="3" y="11" width="18" height="11" rx="2" ry="2" data-astro-cid-vrbpsbwj></rect> <path d="M7 11V7a5 5 0 0 1 10 0v4" data-astro-cid-vrbpsbwj></path> </svg>
Checkout seguro con Webpay / Mercado Pago
</p> </div> </aside> </div> </div> </section> ${renderScript($$result2, "/Users/test/Desktop/teddy-bear-shop/src/pages/carrito.astro?astro&type=script&index=0&lang.ts")}  ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/carrito.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/carrito.astro";
const $$url = "/carrito";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Carrito,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
