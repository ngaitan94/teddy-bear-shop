# Plan de Contratación: Founding Engineer

## 1. Founding Engineer

### Summary
Primer empleado técnico (employee #1) con equity significativo para co-liderar la evolución técnica post-lanzamiento y escalar la plataforma de peluches personalizados.

### Expertise & Responsibilities
**Qué hace este rol:**
- Co-propietario técnico de la arquitectura: hereda MVP (Astro + React + Supabase + Transbank) y decide evolución
- Construye features post-launch: personalización avanzada (fotos, formas, accesorios), panel admin operaciones, programa referidos, cuentas usuario
- Define y ejecuta estrategia técnica: observabilidad, CI/CD maduro, load testing, migración arquitectura si ROI justificado
- Colabora directo con CEO en priorización: traduce visión negocio a roadmap técnico con tradeoffs explícitos
- Establece cultura ingeniería: code review, testing, documentación, incident response, hiring futuro
- On-call rotativo (compartido con CEO inicialmente) para incidencias producción

**Responsabilidades detalladas:**
- **Semanas 1-2**: Auditoría técnica completa → doc arquitectura + debt priorizado + plan 90 días
- **Semanas 3-6**: Personalización v1 (pipeline imagen → mockup → impresión) + feature flags + tests E2E
- **Semanas 7-10**: Panel admin (pedidos, estados, stock, export, alertas) + accounts usuario (login, historial, reorden 1-click)
- **Semanas 11-14**: Referral system + analytics producto (funnel, cohortes, A/B testing framework) + observabilidad completa
- **Continuo**: Code review todo PR, pairing con CEO en features críticas, mentoring futuros hires

### Priorities
1. **Entregar personalización v1 (fotos en peluche) antes de Mes 2** — desbloquea nuevo revenue stream y diferenciación
2. **Panel admin operaciones antes de Mes 2** — elimina cuellos de botella manuales del CEO en fulfillment
3. **Observabilidad y alertas antes de Semana 2 post-launch** — visibilidad real de salud sistema con tráfico real
4. **Cultura de ingeniería desde día 1** — standards que escalen al equipo 3-5 en 12 meses
5. **Autonomía en decisiones técnicas** — CEO define "qué" y "por qué", Founding Engineer define "cómo" y "cuándo"

### Boundaries
**Qué NO hace este rol:**
- ❌ Solo frontend / solo backend / solo DevOps — es full-stack owner
- ❌ Recibir tickets y codearlos sin cuestionar — product mindset obligatorio
- ❌ "Mantener el MVP" sin visión de evolución — el MVP es punto de partida, no destino
- ❌ Gestión de gente (por ahora) — es IC senior, no EM; hiring futuro es colaboración con CEO
- ❌ Soporte cliente directo — exceptua escalaciones técnicas de soporte
- ❌ Decisiones de negocio puras (precio, marketing, logística) — input técnico sí, decisión no

### Tools & Permissions
**Accesos necesarios:**
- **GitHub**: Admin repo teddy-bear-shop (push, merge, settings, secrets, environments)
- **Vercel**: Owner project (deploy, domains, env vars, analytics, logs, edge config)
- **Supabase**: Owner organization (database, auth, storage, edge functions, backups, billing)
- **Transbank Webpay**: Credenciales comercio (certificación, llaves, logs transacciones)
- **Resend**: API keys, dominios, templates, webhooks
- **Sentry**: Owner org (proyectos, alerts, releases, user feedback)
- **PostHog**: Owner project (eventos, dashboards, feature flags, session replay)
- **Cloudflare/Registrar**: DNS, SSL, WAF rules (si aplica)
- **1Password/Team**: Vault compartido secrets, SSH keys, API keys
- **Slack/Linear/Notion**: Admin workspace para crear canales, projects, docs

**Herramientas de trabajo:**
- Cursor/VS Code + GitHub Copilot
- Supabase CLI + Vercel CLI + GitHub CLI
- Postman/Insomnia para API testing
- pgAdmin/DBeaver para DB access
- Figma (view) para designs

### Communication
**Tono y estilo:**
- Directo, honesto, sin burocracia — "disagree and commit" real
- Async-first: Linear issues + GitHub PRs + Notion docs > reuniones
- Reuniones: máx 2/semana (sync lunes 30min planning, viernes 30min retro + demo)
- Documenta decisiones técnicas en Notion (ADR ligeros): contexto, opciones, decisión, consecuencias
- Feedback inmediato en PRs: "esto rompe X", "considera Y", "aprobado con nits"
- Escalación: Slack urgente → llamada 5min → decisión documentada

**Interacción con CEO:**
- Daily async: "hoy hago X, bloqueo Y, necesito decisión Z"
- Weekly sync: roadmap, tradeoffs, métricas, gente
- Decisiones técnicas > 2 días esfuerzo: propuesta escrita (1 pág) → discusión → decisión
- Equity discussions: transparentes, por escrito, con abogado si > 1% cambio

### Collaboration & Escalation
**Con quién trabaja:**
- **CEO (Fundador)**: Daily async + weekly sync. Escalación: decisiones arquitectura > 2 días, tradeoffs negocio/técnica, hiring, equity, fundraising
- **Diseñador (freelance/agencia)**: Handoff Figma → código. Escalación: scope creep, inconsistencias design system
- **Operaciones/Logística (CEO + eventual hire)**: Panel admin requirements. Escalación: flujos que no caben en UI actual
- **Soporte cliente (CEO inicial)**: Bugs reportados por usuarios. Escalación: patrones recurrentes → fix root cause
- **Abogado/Contador (externos)**: Compliance SII, términos, privacidad. Escalación: requerimientos legales que afectan arquitectura

**Rutas de escalación:**
1. **Técnica bloqueante > 4h**: Slack CEO → llamada 10min → decisión
2. **Incidente producción (P0)**: Paging → war room Slack → fix → post-mortem 24h
3. **Desacuerdo arquitectura**: ADR escrito → discusión async 24h → CEO decide si empate
4. **Necesidad recursos (herramientas, budget, gente)**: Propuesta escrita → CEO aprueba/deniega 48h
5. **Conflicto interpersonal**: Directo entre partes → si no resuelve, CEO media