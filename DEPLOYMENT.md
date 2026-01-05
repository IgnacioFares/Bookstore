# 🚀 Guía de Despliegue - BookStore

Esta guía te ayudará a desplegar tu aplicación BookStore en diferentes plataformas.

## 📦 Construcción para Producción

Antes de desplegar, construye la aplicación:

```bash
pnpm build
# o
npm run build
```

Esto generará una carpeta `dist/` con los archivos optimizados para producción.

## 🌐 Opciones de Despliegue

### 1. Vercel (Recomendado) ⭐

Vercel es perfecto para aplicaciones React/Vite y es completamente gratuito para proyectos personales.

#### Pasos:

1. **Instala Vercel CLI** (opcional):
```bash
pnpm add -g vercel
```

2. **Desde GitHub** (Método recomendado):
   - Sube tu código a GitHub
   - Ve a [vercel.com](https://vercel.com)
   - Haz clic en "New Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente la configuración de Vite
   - Haz clic en "Deploy"

3. **Desde CLI**:
```bash
vercel
```

#### Configuración automática:
Vercel detecta Vite automáticamente, pero puedes crear `vercel.json`:

```json
{
  "buildCommand": "pnpm build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

**URL de ejemplo**: `https://tu-proyecto.vercel.app`

---

### 2. Netlify

Otra excelente opción gratuita con despliegue continuo.

#### Pasos:

1. **Desde GitHub**:
   - Sube tu código a GitHub
   - Ve a [netlify.com](https://netlify.com)
   - Haz clic en "Add new site" → "Import an existing project"
   - Conecta tu repositorio de GitHub
   - Configuración:
     - Build command: `pnpm build` o `npm run build`
     - Publish directory: `dist`
   - Haz clic en "Deploy"

2. **Desde CLI**:
```bash
# Instala Netlify CLI
pnpm add -g netlify-cli

# Deploy
netlify deploy --prod
```

3. **Drag & Drop**:
   - Construye localmente: `pnpm build`
   - Ve a [app.netlify.com/drop](https://app.netlify.com/drop)
   - Arrastra la carpeta `dist/`

#### Configuración (netlify.toml):
```toml
[build]
  command = "pnpm build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**URL de ejemplo**: `https://tu-proyecto.netlify.app`

---

### 3. GitHub Pages

Ideal si ya estás usando GitHub.

#### Pasos:

1. **Instala gh-pages**:
```bash
pnpm add -D gh-pages
```

2. **Actualiza package.json**:
```json
{
  "homepage": "https://tu-usuario.github.io/tu-repo",
  "scripts": {
    "predeploy": "pnpm build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. **Actualiza vite.config.js**:
```js
export default {
  base: '/tu-repo/', // Nombre de tu repositorio
  // ... resto de la configuración
}
```

4. **Deploy**:
```bash
pnpm deploy
```

5. **Configura GitHub Pages**:
   - Ve a Settings → Pages
   - Source: gh-pages branch
   - Guarda

**URL de ejemplo**: `https://tu-usuario.github.io/tu-repo`

---

### 4. Firebase Hosting

Buena opción si planeas añadir backend con Firebase.

#### Pasos:

1. **Instala Firebase CLI**:
```bash
pnpm add -g firebase-tools
```

2. **Inicia sesión**:
```bash
firebase login
```

3. **Inicializa Firebase**:
```bash
firebase init hosting
```
   - Selecciona tu proyecto o crea uno nuevo
   - Public directory: `dist`
   - Single-page app: `Yes`
   - GitHub deployment: Opcional

4. **Construye y despliega**:
```bash
pnpm build
firebase deploy
```

#### Configuración (firebase.json):
```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

**URL de ejemplo**: `https://tu-proyecto.web.app`

---

### 5. Render

Plataforma moderna con tier gratuito generoso.

#### Pasos:

1. **Desde GitHub**:
   - Sube tu código a GitHub
   - Ve a [render.com](https://render.com)
   - New → Static Site
   - Conecta tu repositorio
   - Configuración:
     - Build Command: `pnpm build`
     - Publish Directory: `dist`
   - Create Static Site

**URL de ejemplo**: `https://tu-proyecto.onrender.com`

---

### 6. Cloudflare Pages

Rápido y con CDN global incluido.

#### Pasos:

1. **Desde GitHub**:
   - Ve a [pages.cloudflare.com](https://pages.cloudflare.com)
   - Create a project
   - Conecta tu repositorio de GitHub
   - Configuración:
     - Framework: Vite
     - Build command: `pnpm build`
     - Build output: `dist`
   - Save and Deploy

**URL de ejemplo**: `https://tu-proyecto.pages.dev`

---

## 🔧 Configuración de Variables de Entorno

Si tu proyecto usa variables de entorno:

### Archivo `.env`:
```env
VITE_API_KEY=tu_api_key
VITE_API_URL=https://api.example.com
```

### En Vercel:
- Settings → Environment Variables
- Añade cada variable

### En Netlify:
- Site settings → Build & deploy → Environment
- Añade cada variable

### En código:
```js
const apiKey = import.meta.env.VITE_API_KEY;
```

**Importante**: Variables deben empezar con `VITE_` para ser expuestas al cliente.

---

## 🎯 Optimizaciones Pre-Despliegue

### 1. Optimiza imágenes
```bash
# Si usas muchas imágenes locales
pnpm add -D vite-plugin-imagemin
```

### 2. Analiza el bundle
```bash
pnpm build
pnpm add -D rollup-plugin-visualizer
```

Añade a `vite.config.js`:
```js
import { visualizer } from 'rollup-plugin-visualizer';

export default {
  plugins: [
    visualizer({ open: true })
  ]
}
```

### 3. Verifica el build localmente
```bash
pnpm build
pnpm preview
```
Abre `http://localhost:4173` para probar la versión de producción.

---

## 📊 Monitoreo Post-Despliegue

### Analytics

#### Google Analytics
```html
<!-- En index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

#### Vercel Analytics
```bash
pnpm add @vercel/analytics
```

```jsx
// En App.jsx
import { Analytics } from '@vercel/analytics/react';

function App() {
  return (
    <>
      <YourApp />
      <Analytics />
    </>
  );
}
```

---

## 🔒 Seguridad

### Headers de Seguridad (Netlify)
```toml
# netlify.toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

---

## 🌍 Dominios Personalizados

### En Vercel:
1. Settings → Domains
2. Add domain
3. Configura los DNS según las instrucciones

### En Netlify:
1. Domain settings → Add custom domain
2. Sigue las instrucciones de DNS

---

## 🚨 Troubleshooting

### Error: "Blank page after deployment"
- Verifica que `base` en `vite.config.js` sea correcto
- Revisa la consola del navegador para errores
- Verifica que la carpeta de output sea `dist`

### Error: "404 on page refresh"
- Configura redirects para SPA (ver configuraciones arriba)
- Netlify: `_redirects` o `netlify.toml`
- Vercel: `vercel.json` con rewrites

### Error: "Build fails"
- Verifica que todas las dependencias estén en `dependencies`, no solo en `devDependencies`
- Revisa los logs de build para errores específicos
- Prueba el build localmente: `pnpm build`

---

## 📝 Checklist Pre-Despliegue

- [ ] Build local exitoso (`pnpm build`)
- [ ] Preview local funciona (`pnpm preview`)
- [ ] No hay errores en la consola
- [ ] Todas las imágenes cargan correctamente
- [ ] Links y navegación funcionan
- [ ] Responsive en móvil, tablet y desktop
- [ ] Performance optimizada (Lighthouse > 90)
- [ ] SEO básico implementado (meta tags)
- [ ] README.md actualizado
- [ ] Variables de entorno configuradas
- [ ] .gitignore incluye archivos sensibles

---

## 🎉 ¡Listo para Portfolio!

Una vez desplegado:
1. Añade el link en tu README.md
2. Comparte en redes sociales
3. Añade a tu portfolio personal
4. Incluye capturas de pantalla
5. Escribe un artículo sobre el proyecto

**¡Felicitaciones por tu despliegue! 🚀**
