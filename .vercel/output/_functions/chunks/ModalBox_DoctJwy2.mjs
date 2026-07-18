import { e as createComponent, m as maybeRenderHead, g as addAttribute, r as renderTemplate, h as createAstro, l as renderComponent, n as renderScript } from './astro/server_CejyzmjX.mjs';
import 'piccolore';
import 'clsx';
/* empty css                         */

const $$Astro$1 = createAstro();
const $$Brand = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Brand;
  const { src, alt = "Logitipo", href = "/" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(href, "href")} class="brand" data-astro-cid-7eczacpb> <img${addAttribute(src, "src")}${addAttribute(alt, "alt")} data-astro-cid-7eczacpb> </a> `;
}, "/Users/test/Desktop/teddy-bear-shop/src/components/Brand.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<footer class="footer" data-astro-cid-sz7xmlte> <div class="wrapper main-wrapper" data-astro-cid-sz7xmlte> <div class="column" data-astro-cid-sz7xmlte> ${renderComponent($$result, "Brand", $$Brand, { "src": "/logo.svg", "href": "/", "alt": "Teddy Bear Shop", "data-astro-cid-sz7xmlte": true })} <p class="manifest" data-astro-cid-sz7xmlte>
El regalo que habla por ti. Crea un peluche único con tu mensaje de voz y sorprende a quien más quieres. ❤️
</p> <div class="social-links" data-astro-cid-sz7xmlte> <a href="https://instagram.com/teddybears.cl" aria-label="Instagram" data-astro-cid-sz7xmlte> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte> <path d="M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" data-astro-cid-sz7xmlte></path> <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" data-astro-cid-sz7xmlte></path> <path d="M16.5 7.5l0 .01" data-astro-cid-sz7xmlte></path> </svg> </a> <a href="https://tiktok.com/@teddybears.cl" aria-label="TikTok" data-astro-cid-sz7xmlte> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte> <path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" data-astro-cid-sz7xmlte></path> </svg> </a> </div> </div> <div class="column" data-astro-cid-sz7xmlte> <h2 data-astro-cid-sz7xmlte>Contacto</h2> <ul data-astro-cid-sz7xmlte> <li data-astro-cid-sz7xmlte> <a href="/" data-astro-cid-sz7xmlte> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte> <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" data-astro-cid-sz7xmlte></path> <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" data-astro-cid-sz7xmlte></path> </svg>
Santiago, Chile
</a> </li> <li data-astro-cid-sz7xmlte> <a href="/" data-astro-cid-sz7xmlte> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte> <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" data-astro-cid-sz7xmlte></path> <path d="M12 12l-2 -3" data-astro-cid-sz7xmlte></path> <path d="M12 7v5" data-astro-cid-sz7xmlte></path> </svg>
Lun-Vie, 9:00 - 18:00
</a> </li> <li data-astro-cid-sz7xmlte> <a href="mailto:hola@teddybears.cl" data-astro-cid-sz7xmlte> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte> <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" data-astro-cid-sz7xmlte></path> <path d="M3 7l9 6l9 -6" data-astro-cid-sz7xmlte></path> </svg>
hola@teddybears.cl
</a> </li> <li data-astro-cid-sz7xmlte> <a href="https://wa.me/56912345678" data-astro-cid-sz7xmlte> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-sz7xmlte> <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" data-astro-cid-sz7xmlte></path> </svg>
+56 9 1234 5678
</a> </li> </ul> </div> <div class="column" data-astro-cid-sz7xmlte> <h2 data-astro-cid-sz7xmlte>Productos</h2> <ul data-astro-cid-sz7xmlte> <li data-astro-cid-sz7xmlte><a href="/peluches" data-astro-cid-sz7xmlte>Todos los Peluches</a></li> <li data-astro-cid-sz7xmlte><a href="/personalizar" data-astro-cid-sz7xmlte>Personaliza tu Peluche</a></li> <li data-astro-cid-sz7xmlte><a href="/packaging" data-astro-cid-sz7xmlte>Packaging</a></li> <li data-astro-cid-sz7xmlte><a href="/como-funciona" data-astro-cid-sz7xmlte>Cómo Funciona</a></li> </ul> </div> <div class="column" data-astro-cid-sz7xmlte> <h2 data-astro-cid-sz7xmlte>Newsletter</h2> <p data-astro-cid-sz7xmlte>Recibe ofertas y novedades directamente en tu correo.</p> <form id="newsletter-form" data-astro-cid-sz7xmlte> <div class="field-group" data-astro-cid-sz7xmlte> <input type="email" name="email" placeholder="Tu email" required data-astro-cid-sz7xmlte> </div> <p class="terms" data-astro-cid-sz7xmlte>
Al suscribirte, aceptas nuestros <a href="/terminos-y-condiciones" data-astro-cid-sz7xmlte>términos y condiciones</a>.
</p> <button type="submit" data-astro-cid-sz7xmlte>Suscribirse</button> </form> </div> </div> </footer> `;
}, "/Users/test/Desktop/teddy-bear-shop/src/components/Footer.astro", void 0);

const $$Astro = createAstro();
const $$Copyright = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Copyright;
  const { brand = "Inadaptado.cl", year = (/* @__PURE__ */ new Date()).getFullYear(), bgColor = "#000000", textColor = "#ffffff" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section class="copyright"${addAttribute({ backgroundColor: bgColor, color: textColor }, "style")} data-astro-cid-55hnotdj> <div class="wrapper main-wrapper" data-astro-cid-55hnotdj> <p class="text" data-astro-cid-55hnotdj>© ${year} ${brand} <span class="separator" data-astro-cid-55hnotdj>|</span> <span class="rights" data-astro-cid-55hnotdj>Todos los derechos reservados.</span></p> <div class="msg" data-astro-cid-55hnotdj> <p data-astro-cid-55hnotdj>Hecho con <span class="heart" data-astro-cid-55hnotdj>❤</span> por </p> <a href="https://inadaptado.cl" target="_blank" data-astro-cid-55hnotdj> <img src="/logo_inadaptado_bl.png" alt="Inadaptado" data-astro-cid-55hnotdj> </a> </div> </div> </section> `;
}, "/Users/test/Desktop/teddy-bear-shop/src/components/Copyright.astro", void 0);

const $$ToastNotification = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div id="toast-container" class="toast-container" aria-live="polite" aria-label="Notificaciones"></div> ${renderScript($$result, "/Users/test/Desktop/teddy-bear-shop/src/components/ToastNotification.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/components/ToastNotification.astro", void 0);

const $$ModalBox = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="modal" data-astro-cid-brt7a3vj> <div class="modal-box" data-astro-cid-brt7a3vj> <img src="https://placehold.co/600x400" alt="Inadaptado" data-astro-cid-brt7a3vj> <button data-astro-cid-brt7a3vj>Aceptar</button> </div> </div>  ${renderScript($$result, "/Users/test/Desktop/teddy-bear-shop/src/components/ModalBox.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/components/ModalBox.astro", void 0);

export { $$Footer as $, $$Copyright as a, $$ToastNotification as b, $$ModalBox as c, $$Brand as d };
