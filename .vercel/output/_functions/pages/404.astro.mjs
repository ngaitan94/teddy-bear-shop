import { e as createComponent, m as maybeRenderHead, g as addAttribute, k as renderSlot, r as renderTemplate, h as createAstro, l as renderComponent } from '../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_weKmNM6D.mjs';
import 'clsx';
/* empty css                               */
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Button = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Button;
  const { href = "#", clase = "", variant = "primary" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(href, "href")}${addAttribute(`btn ${variant} ${clase}`, "class")} data-astro-cid-vnzlvqnm> ${renderSlot($$result, $$slots["default"])} </a> `;
}, "/Users/test/Desktop/teddy-bear-shop/src/components/Button.astro", void 0);

const $$404 = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "404 - P\xE1gina no encontrada", "data-astro-cid-zetdm5md": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="main-wrapper" data-astro-cid-zetdm5md> <div class="hero-error" data-astro-cid-zetdm5md> <h1 data-astro-cid-zetdm5md>404</h1> <p data-astro-cid-zetdm5md>Página no encontrada</p> <div class="links flex-row gap-large" data-astro-cid-zetdm5md> ${renderComponent($$result2, "Button", $$Button, { "href": "/", "data-astro-cid-zetdm5md": true }, { "default": ($$result3) => renderTemplate`Ir al inicio` })} </div> </div> </main> ` })} `;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/404.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/404.astro";
const $$url = "/404";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$404,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
