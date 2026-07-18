import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead, n as renderScript } from '../../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../chunks/Layout_weKmNM6D.mjs';
/* empty css                                      */
export { renderers } from '../../renderers.mjs';

const $$Fallido = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Pago fallido - Teddy Bear Shop", "description": "Tu pago no pudo ser procesado", "data-astro-cid-5yn2dt5p": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="payment-result failure" data-astro-cid-5yn2dt5p> <div class="result-container" data-astro-cid-5yn2dt5p> <div class="failure-icon" data-astro-cid-5yn2dt5p> <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="1.5" data-astro-cid-5yn2dt5p> <circle cx="12" cy="12" r="10" data-astro-cid-5yn2dt5p></circle> <line x1="15" y1="9" x2="9" y2="15" data-astro-cid-5yn2dt5p></line> <line x1="9" y1="9" x2="15" y2="15" data-astro-cid-5yn2dt5p></line> </svg> </div> <h1 data-astro-cid-5yn2dt5p>Pago no completado</h1> <p class="result-message" data-astro-cid-5yn2dt5p>No pudimos procesar tu pago. Por favor, inténtalo nuevamente.</p> <div class="order-details" data-astro-cid-5yn2dt5p> <p data-astro-cid-5yn2dt5p>Número de orden: <strong id="order-number" data-astro-cid-5yn2dt5p>---</strong></p> <p data-astro-cid-5yn2dt5p>Código de error: <strong id="error-code" data-astro-cid-5yn2dt5p>---</strong></p> </div> <p class="result-details" data-astro-cid-5yn2dt5p>
Tu orden se ha guardado. Puedes reintentar el pago desde la página del pedido 
        o contactarnos si necesitas ayuda.
</p> <div class="result-actions" data-astro-cid-5yn2dt5p> <a href="#" class="btn btn-secondary" id="retry-payment" data-astro-cid-5yn2dt5p>Reintentar pago</a> <a href="#" class="btn btn-primary" id="view-order" data-astro-cid-5yn2dt5p>Ver mi pedido</a> </div> </div> </main> ${renderScript($$result2, "/Users/test/Desktop/teddy-bear-shop/src/pages/pago/fallido.astro?astro&type=script&index=0&lang.ts")}  ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/pago/fallido.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/pago/fallido.astro";
const $$url = "/pago/fallido";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Fallido,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
