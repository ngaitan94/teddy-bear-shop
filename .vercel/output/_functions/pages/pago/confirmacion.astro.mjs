import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead, n as renderScript } from '../../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../chunks/Layout_weKmNM6D.mjs';
/* empty css                                           */
export { renderers } from '../../renderers.mjs';

const $$Confirmacion = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Procesando pago - Teddy Bear Shop", "data-astro-cid-v6gh47fi": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="payment-processing" data-astro-cid-v6gh47fi> <div class="processing-container" data-astro-cid-v6gh47fi> <div class="spinner" data-astro-cid-v6gh47fi></div> <h1 data-astro-cid-v6gh47fi>Procesando tu pago...</h1> <p data-astro-cid-v6gh47fi>Por favor espera mientras confirmamos tu transacción con Webpay</p> <p class="order-ref" id="order-ref" data-astro-cid-v6gh47fi></p> </div> </main> ${renderScript($$result2, "/Users/test/Desktop/teddy-bear-shop/src/pages/pago/confirmacion.astro?astro&type=script&index=0&lang.ts")}  ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/pago/confirmacion.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/pago/confirmacion.astro";
const $$url = "/pago/confirmacion";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Confirmacion,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
