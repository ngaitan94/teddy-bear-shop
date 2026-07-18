import { defineMiddleware } from 'astro:middleware';

const ADMIN_SECRET = import.meta.env.ADMIN_SECRET;

export const onRequest = defineMiddleware(async (context, next) => {
  if (!context.url.pathname.startsWith('/admin')) {
    return next();
  }

  if (context.url.pathname === '/admin/login') {
    return next();
  }

  const session = context.cookies.get('admin_session');
  if (!session || session.value !== ADMIN_SECRET) {
    return context.redirect('/admin/login');
  }

  return next();
});
