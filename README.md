# Boilerplate Astro — Inadaptado.cl

Plantilla base para proyectos web de **Inadaptado.cl** construida con [Astro](https://astro.build). Incluye componentes reutilizables, estilos base y estructura lista para extender.

## Requisitos

- **Node.js** 18+  
- **npm** (o pnpm/yarn)

## Inicio rápido

**Repositorio:** [https://github.com/ngaitan94/astro-boillerplate-2026.git](https://github.com/ngaitan94/astro-boillerplate-2026.git)

```sh
# Clonar el repositorio
git clone https://github.com/ngaitan94/astro-boillerplate-2026.git
cd astro-boillerplate-2026

# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:4321)
npm run dev

# Build de producción
npm run build

# Vista previa del build
npm run preview
```

## Estructura del proyecto

```text
/
├── public/
│   └── backend/           # PHP y config para backend (cors, conn, config, etc.)
├── src/
│   ├── components/        # Componentes Astro reutilizables
│   │   ├── Brand.astro
│   │   ├── Button.astro
│   │   ├── Copyright.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Loader.astro
│   │   ├── ModalBox.astro
│   │   ├── Socialbar.astro
│   │   ├── ToastNotification.astro
│   │   ├── VideoHero.astro
│   │   └── WhatsappButton.astro
│   ├── js/
│   │   ├── scripts.js
│   │   └── toast.js
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   └── terminos-y-condiciones.astro
│   └── styles/
│       ├── reset.css
│       ├── style.css
│       └── toast.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

- **`src/pages/`** — Cada `.astro` o `.md` se convierte en una ruta.
- **`src/components/`** — Componentes compartidos (Header, Footer, modales, toasts, etc.).
- **`src/layouts/`** — Layout principal de la web.
- **`public/`** — Archivos estáticos y carpeta `backend/` (PHP) que se copia al build.

## Comandos

| Comando              | Descripción                                      |
|----------------------|--------------------------------------------------|
| `npm install`        | Instala dependencias                             |
| `npm run dev`        | Servidor de desarrollo en `localhost:4321`        |
| `npm run build`      | Build de producción en `./dist/`                 |
| `npm run preview`    | Sirve `./dist/` para probar el build             |
| `npm run astro ...`  | CLI de Astro (ej. `astro add`, `astro check`)    |

## Stack

- **Astro** 5.x  
- **TypeScript**  
- **Montserrat** (variable, vía `@fontsource-variable/montserrat`)  
- **PHP** en `public/backend/` para formularios/API si se despliega en entorno con PHP  

## Personalización

1. **Branding**: Ajustar `Brand.astro`, colores y tipografía en `src/styles/`.
2. **Contenido**: Editar `src/pages/index.astro` y el `Layout.astro`.
3. **Backend**: Configurar `public/backend/config.php` y `conn.php` según tu entorno.
4. **WhatsApp**: Configurar número/enlace en `WhatsappButton.astro`.

## Despliegue

El comando `npm run build` genera la carpeta `dist/`. Puedes desplegar `dist/` en cualquier host estático (Vercel, Netlify, etc.). Si usas el backend PHP, el servidor debe soportar PHP y la carpeta `backend/` debe ser accesible.

---

**Inadaptado.cl** — Boilerplate 2026
