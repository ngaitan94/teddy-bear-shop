import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_COYetBhd.mjs';
import { manifest } from './manifest_Cg8qjbjc.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/404.astro.mjs');
const _page2 = () => import('./pages/admin/audio.astro.mjs');
const _page3 = () => import('./pages/admin/login.astro.mjs');
const _page4 = () => import('./pages/admin/logout.astro.mjs');
const _page5 = () => import('./pages/admin/pedidos/_id_.astro.mjs');
const _page6 = () => import('./pages/admin.astro.mjs');
const _page7 = () => import('./pages/api/admin/login.astro.mjs');
const _page8 = () => import('./pages/api/admin/orders/_id_.astro.mjs');
const _page9 = () => import('./pages/api/contact.astro.mjs');
const _page10 = () => import('./pages/api/orders.astro.mjs');
const _page11 = () => import('./pages/api/payments/webhook.astro.mjs');
const _page12 = () => import('./pages/api/payments/webpay/confirm.astro.mjs');
const _page13 = () => import('./pages/api/payments/webpay/init.astro.mjs');
const _page14 = () => import('./pages/api/payments/webpay/status.astro.mjs');
const _page15 = () => import('./pages/blog/ideas-regalos-originales-chile.astro.mjs');
const _page16 = () => import('./pages/blog/regalo-que-habla-por-ti.astro.mjs');
const _page17 = () => import('./pages/blog/relaciones-a-distancia-consejos.astro.mjs');
const _page18 = () => import('./pages/carrito.astro.mjs');
const _page19 = () => import('./pages/checkout.astro.mjs');
const _page20 = () => import('./pages/como-funciona.astro.mjs');
const _page21 = () => import('./pages/contacto.astro.mjs');
const _page22 = () => import('./pages/pago/confirmacion.astro.mjs');
const _page23 = () => import('./pages/pago/exito.astro.mjs');
const _page24 = () => import('./pages/pago/fallido.astro.mjs');
const _page25 = () => import('./pages/pedido/_ordernumber_.astro.mjs');
const _page26 = () => import('./pages/peluches.astro.mjs');
const _page27 = () => import('./pages/personalizar.astro.mjs');
const _page28 = () => import('./pages/producto/_id_.astro.mjs');
const _page29 = () => import('./pages/terminos-y-condiciones.astro.mjs');
const _page30 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["src/pages/404.astro", _page1],
    ["src/pages/admin/audio.astro", _page2],
    ["src/pages/admin/login.astro", _page3],
    ["src/pages/admin/logout.ts", _page4],
    ["src/pages/admin/pedidos/[id].astro", _page5],
    ["src/pages/admin/index.astro", _page6],
    ["src/pages/api/admin/login.ts", _page7],
    ["src/pages/api/admin/orders/[id].ts", _page8],
    ["src/pages/api/contact.ts", _page9],
    ["src/pages/api/orders.ts", _page10],
    ["src/pages/api/payments/webhook.ts", _page11],
    ["src/pages/api/payments/webpay/confirm.ts", _page12],
    ["src/pages/api/payments/webpay/init.ts", _page13],
    ["src/pages/api/payments/webpay/status.ts", _page14],
    ["src/pages/blog/ideas-regalos-originales-chile.astro", _page15],
    ["src/pages/blog/regalo-que-habla-por-ti.astro", _page16],
    ["src/pages/blog/relaciones-a-distancia-consejos.astro", _page17],
    ["src/pages/carrito.astro", _page18],
    ["src/pages/checkout.astro", _page19],
    ["src/pages/como-funciona.astro", _page20],
    ["src/pages/contacto.astro", _page21],
    ["src/pages/pago/confirmacion.astro", _page22],
    ["src/pages/pago/exito.astro", _page23],
    ["src/pages/pago/fallido.astro", _page24],
    ["src/pages/pedido/[orderNumber].astro", _page25],
    ["src/pages/peluches.astro", _page26],
    ["src/pages/personalizar.astro", _page27],
    ["src/pages/producto/[id].astro", _page28],
    ["src/pages/terminos-y-condiciones.astro", _page29],
    ["src/pages/index.astro", _page30]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./noop-entrypoint.mjs'),
    middleware: () => import('./_astro-internal_middleware.mjs')
});
const _args = {
    "middlewareSecret": "81a1be3a-d11a-424a-b988-4043d1cc5155",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;
const _start = 'start';
if (Object.prototype.hasOwnProperty.call(serverEntrypointModule, _start)) ;

export { __astrojsSsrVirtualEntry as default, pageMap };
