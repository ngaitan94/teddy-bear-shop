# Plan de Contratación - Teddy Bear Shop

## Contexto
Empresa en fase pre-lanzamiento (MVP ~95% completado), lista para Semana 4 de lanzamiento. Necesitamos Founding Engineer como employee #1 técnico para escalar producto post-lanzamiento.

---

## 1. Founding Engineer (Employee #1 Técnico)

### Summary
Socio técnico fundador (employee #1) que asume ownership total del producto post-MVP: arquitectura, desarrollo, infra, equipo futuro. Equity significativo, sueldo mercado, voz en decisiones estratégicas.

### Expertise & Responsibilities
- **Arquitectura & Stack**: Decidir y evolucionar stack (Astro/React/TS, Supabase, Vercel, Transbank) con ownership total
- **Desarrollo Full-Stack**: Features end-to-end: personalización v1 (voz + accesorios + packaging), panel admin/operaciones, programa referidos, analytics
- **Infra & DevOps**: CI/CD, observabilidad, performance (Core Web Vitals), seguridad, backups, disaster recovery
- **Producto & UX**: Colaborar directo con CEO en discovery, priorización, métricas; prototipar rápido, iterar con datos reales
- **Equipo & Cultura**: Definir estándares de código, hiring plan técnico futuro, onboarding, cultura de ingeniería
- **Operaciones**: Soporte a producción post-lanzamiento, incident response, feature flags, rollouts seguros

### Priorities
1. **Semana 1-2**: Onboarding profundo, auditoría código/infra, plan 30/60/90 días acordado con CEO
2. **Mes 1**: Personalización v1 en producción (grabación voz + accesorios + packaging), panel admin básico
3. **Mes 2**: Programa referidos/embajadores, analytics eventos (Mixpanel/PostHog), A/B testing framework
4. **Mes 3**: Escalabilidad prep (load testing, caching, CDN optimización), hiring plan próximo ingeniero, tech debt zero crítico
5. **Continuo**: Velocidad de entrega sostenible, code quality, security, documentación viva

### Boundaries
- **NO** decide estrategia de negocio, pricing, marketing, marca, legal, finanzas (input sí, decisión no)
- **NO** gestiona operaciones logísticas / fulfillment / atención al cliente (colabora con datos/automatización)
- **NO** hace sales / fundraising / investor relations (puede participar en due diligence técnico)
- **NO** es CTO titular día 1 — el título llega con equipo a cargo (6-12 meses)

### Tools & Permissions
- **Code**: Write access total al repo (GitHub), admin en Vercel, Supabase, Transbank portal dev
- **Infra**: Admin en Vercel, Supabase, Cloudflare (DNS), GitHub Actions, Sentry/LogRocket
- **Datos**: Read/write Supabase (Postgres, Auth, Storage, Edge Functions), Metabase/PostHog admin
- **Comunicación**: Slack/Discord admin, Notion/Linear admin, acceso 1Password team
- **Financiero**: Visibilidad Stripe/Transbank dashboard (read-only), sin permisos de movimiento de fondos

### Communication
- **Tono**: Directo, honesto, constructivo. "Disagree and commit" como norma.
- **Ritmos**: Daily async (Slack), Weekly sync 1:1 CEO (30 min), Monthly planning (2h), Quarterly offsite
- **Documentación**: ADRs para decisiones arquitectónicas, RFCs para features >2 días, runbooks para ops
- **Feedback**: Radical candor. Si algo no va bien, se dice ya, en privado, con propuesta.

### Collaboration & Escalation
- **CEO (Nicolás)**: Socio estratégico. Decisiones de producto/negocio juntos. Escalación: desacuerdos de prioridad → CEO decide, técnico → Founding Engineer decide
- **Diseño/UX (externo/freelance)**: Founding Engineer define feasibility, implementa, da feedback técnico
- **Marketing/Growth (CEO + freelance)**: Founding Engineer provee tracking, landing pages, SEO técnico, speed
- **Legal/Compliance (externo)**: Founding Engineer implementa requisitos (datos, pagos, cookies)
- **Futuro equipo**: Founding Engineer lidera hiring técnico, onboarding, mentorship