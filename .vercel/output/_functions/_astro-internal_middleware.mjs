import { d as defineMiddleware, s as sequence } from './chunks/index_B_LVUTX8.mjs';
import 'es-module-lexer';
import './chunks/astro-designed-error-pages_DPeMnI0T.mjs';
import 'piccolore';
import './chunks/astro/server_CejyzmjX.mjs';
import 'clsx';

const ADMIN_SECRET = undefined                            ;
const onRequest$1 = defineMiddleware(async (context, next) => {
  if (!context.url.pathname.startsWith("/admin")) {
    return next();
  }
  if (context.url.pathname === "/admin/login") {
    return next();
  }
  const session = context.cookies.get("admin_session");
  if (!session || session.value !== ADMIN_SECRET) {
    return context.redirect("/admin/login");
  }
  return next();
});

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
