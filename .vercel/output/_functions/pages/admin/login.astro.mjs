import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead, n as renderScript } from '../../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../chunks/Layout_weKmNM6D.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

const $$Login = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Admin Login \u2014 Teddy Bear Shop", "description": "Acceso al panel de administraci\xF3n", "data-astro-cid-rf56lckb": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="admin-login-page" data-astro-cid-rf56lckb> <main class="login-container" data-astro-cid-rf56lckb> <div class="login-card" data-astro-cid-rf56lckb> <header class="login-header" data-astro-cid-rf56lckb> <div class="login-logo" data-astro-cid-rf56lckb> <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.5" aria-hidden="true" data-astro-cid-rf56lckb> <circle cx="12" cy="12" r="10" data-astro-cid-rf56lckb></circle> <circle cx="9" cy="10" r="1.5" fill="#2563eb" stroke="none" data-astro-cid-rf56lckb></circle> <circle cx="15" cy="10" r="1.5" fill="#2563eb" stroke="none" data-astro-cid-rf56lckb></circle> <path d="M8 14c0 0 1.5 3 4 3s4-3 4-3" stroke-width="1.5" data-astro-cid-rf56lckb></path> </svg> </div> <h1 data-astro-cid-rf56lckb>Panel de Administración</h1> <p data-astro-cid-rf56lckb>Ingresa tu contraseña para acceder</p> </header> <form id="login-form" class="login-form" novalidate data-astro-cid-rf56lckb> <div class="form-group" data-astro-cid-rf56lckb> <label for="password" data-astro-cid-rf56lckb>Contraseña</label> <div class="password-input-wrapper" data-astro-cid-rf56lckb> <input type="password" id="password" name="password" required autocomplete="current-password" placeholder="••••••••" aria-describedby="password-error" data-astro-cid-rf56lckb> <button type="button" class="toggle-password" aria-label="Mostrar/ocultar contraseña" data-astro-cid-rf56lckb> <svg class="eye-open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" data-astro-cid-rf56lckb> <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" data-astro-cid-rf56lckb></path> <circle cx="12" cy="12" r="3" data-astro-cid-rf56lckb></circle> </svg> <svg class="eye-closed" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="display: none;" data-astro-cid-rf56lckb> <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" data-astro-cid-rf56lckb></path> <line x1="1" y1="1" x2="23" y2="23" data-astro-cid-rf56lckb></line> </svg> </button> </div> <p id="password-error" class="error-message" aria-live="polite" data-astro-cid-rf56lckb></p> </div> <button type="submit" class="btn btn-primary btn-full" id="login-btn" data-astro-cid-rf56lckb> <span class="btn-text" data-astro-cid-rf56lckb>Acceder</span> <span class="btn-loader" style="display: none;" aria-hidden="true" data-astro-cid-rf56lckb> <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-rf56lckb> <circle cx="12" cy="12" r="10" stroke-opacity="0.25" data-astro-cid-rf56lckb></circle> <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round" data-astro-cid-rf56lckb></path> </svg> </span> </button> <p class="login-hint" style="display: none;" data-astro-cid-rf56lckb> <kbd data-astro-cid-rf56lckb>Ctrl</kbd>+<kbd data-astro-cid-rf56lckb>Shift</kbd>+<kbd data-astro-cid-rf56lckb>L</kbd> para autollenar (solo desarrollo)
</p> </form> <div id="login-error" class="alert alert-error" style="display: none;" role="alert" data-astro-cid-rf56lckb></div> </div> <footer class="login-footer" data-astro-cid-rf56lckb> <p data-astro-cid-rf56lckb><a href="/" data-astro-cid-rf56lckb>← Volver a la tienda</a></p> </footer> </main> </div> ${renderScript($$result2, "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/login.astro?astro&type=script&index=0&lang.ts")}  ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/login.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/login.astro";
const $$url = "/admin/login";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Login,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
