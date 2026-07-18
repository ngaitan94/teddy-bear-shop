import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead, n as renderScript } from '../../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../chunks/Layout_weKmNM6D.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

const $$Exito = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Pago exitoso - Teddy Bear Shop", "description": "Tu pago ha sido confirmado exitosamente", "data-astro-cid-eelin2sk": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="payment-result success" data-astro-cid-eelin2sk> <div class="result-container" data-astro-cid-eelin2sk> <div class="success-icon" data-astro-cid-eelin2sk> <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="1.5" data-astro-cid-eelin2sk> <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" data-astro-cid-eelin2sk></path> <polyline points="22 4 12 14.01 9 11.01" data-astro-cid-eelin2sk></polyline> </svg> </div> <h1 data-astro-cid-eelin2sk>¡Pago confirmado!</h1> <p class="result-message" data-astro-cid-eelin2sk>Tu pago ha sido procesado exitosamente.</p> <div class="order-details" data-astro-cid-eelin2sk> <p data-astro-cid-eelin2sk>Número de orden: <strong id="order-number" data-astro-cid-eelin2sk>---</strong></p> <p data-astro-cid-eelin2sk>Código de autorización: <strong id="auth-code" data-astro-cid-eelin2sk>---</strong></p> </div> <p class="result-details" data-astro-cid-eelin2sk>
Hemos enviado la confirmación a tu email. Tu peluche con mensaje de voz personalizado 
        será preparado y enviado en 1-2 días hábiles.
</p> <div class="result-actions" data-astro-cid-eelin2sk> <a href="/" class="btn btn-secondary" data-astro-cid-eelin2sk>Seguir comprando</a> <a href="#" class="btn btn-primary" id="view-order" data-astro-cid-eelin2sk>Ver mi pedido</a> </div> </div> </main> ${renderScript($$result2, "/Users/test/Desktop/teddy-bear-shop/src/pages/pago/exito.astro?astro&type=script&index=0&lang.ts")}  ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/pago/exito.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/pago/exito.astro";
const $$url = "/pago/exito";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Exito,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
