# 🛠️ Stack Tecnológico - BookStore

## 🎯 Tecnologías Principales

### Frontend Framework
**React 19.2.0** 
- Biblioteca de JavaScript para construir interfaces de usuario
- Uso de hooks modernos (useState, useEffect, useContext, useCallback)
- Component-based architecture
- [Documentación](https://react.dev/)

### Build Tool
**Vite 7.2.4**
- Build tool de próxima generación
- Hot Module Replacement (HMR) ultra rápido
- Build optimizado para producción
- ES modules nativos
- [Documentación](https://vitejs.dev/)

### Styling
**Tailwind CSS 3.4.1**
- Framework CSS utility-first
- Diseño responsive mobile-first
- Configuración personalizada
- PostCSS integration
- [Documentación](https://tailwindcss.com/)

### State Management
**React Context API**
- Gestión de estado global nativa de React
- No requiere bibliotecas adicionales
- Simple y efectivo para proyectos pequeños-medianos

## 🔧 Herramientas de Desarrollo

### Code Quality
**ESLint 9.39.1**
- Linter para JavaScript/JSX
- Reglas personalizadas para React
- Integración con VS Code
- [Documentación](https://eslint.org/)

### CSS Processing
**PostCSS 8.5.6**
- Transformación de CSS con plugins
- Autoprefixer para compatibilidad de navegadores
- Procesamiento de Tailwind CSS

**Autoprefixer 10.4.23**
- Añade prefijos de vendor automáticamente
- Compatibilidad cross-browser

### Package Manager
**pnpm**
- Package manager rápido y eficiente
- Ahorro de espacio en disco
- Lockfile determinista
- Alternativa a npm/yarn

## 🌐 APIs y Servicios

### Open Library API
**Versión**: Pública gratuita
- API RESTful para información de libros
- Sin autenticación requerida
- Endpoints utilizados:
  - `/search.json` - Búsqueda de libros
  - `/subjects/{subject}.json` - Libros por categoría
  - `/{book_id}.json` - Detalles de libro
  - Covers CDN - Imágenes de portadas
- [Documentación](https://openlibrary.org/developers/api)

## 📦 Dependencias de Producción

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0"
}
```

### React
- **Propósito**: Biblioteca principal para UI
- **Tamaño**: ~42KB (minified + gzipped)
- **Licencia**: MIT

### React DOM
- **Propósito**: Renderizado en el DOM
- **Tamaño**: ~130KB (minified + gzipped)
- **Licencia**: MIT

## 🛠️ Dependencias de Desarrollo

```json
{
  "@eslint/js": "^9.39.1",
  "@types/react": "^19.2.5",
  "@types/react-dom": "^19.2.3",
  "@vitejs/plugin-react": "^5.1.1",
  "autoprefixer": "^10.4.23",
  "eslint": "^9.39.1",
  "eslint-plugin-react-hooks": "^7.0.1",
  "eslint-plugin-react-refresh": "^0.4.24",
  "globals": "^16.5.0",
  "postcss": "^8.5.6",
  "tailwindcss": "^3.4.1",
  "vite": "^7.2.4"
}
```

## 🏗️ Arquitectura

### Patrón de Diseño
**Component-Based Architecture**
- Componentes reutilizables y modulares
- Separación de responsabilidades
- Props drilling evitado con Context

### Estructura de Datos

#### Book Object
```typescript
{
  id: string,
  title: string,
  author: string,
  authors: string[],
  publishYear: number,
  isbn: string,
  coverUrl: string,
  pages: number,
  price: number,
  rating: number
}
```

#### Cart Item
```typescript
{
  ...Book,
  quantity: number
}
```

### Estado Global (Context)
```typescript
{
  cartItems: CartItem[],
  addToCart: (book: Book) => void,
  removeFromCart: (id: string) => void,
  updateQuantity: (id: string, quantity: number) => void,
  clearCart: () => void,
  getCartTotal: () => number,
  getCartCount: () => number
}
```

## 🎨 Diseño y UX

### Design System
- **Colores**: Paleta personalizada de rojos (primary)
- **Tipografía**: System fonts por defecto
- **Espaciado**: Escala de Tailwind (4px base)
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)

### Responsive Strategy
- Mobile-first approach
- Grid flexible con columnas adaptativas
- Menu hamburguesa en móvil
- Touch-friendly targets (44px mínimo)

### Accessibility
- Semantic HTML
- ARIA labels donde sea necesario
- Keyboard navigation
- Color contrast ratios WCAG AA

## 🔄 Flow de Datos

```
Usuario
  ↓
UI Component (presentational)
  ↓
Event Handler
  ↓
Context Action / API Call
  ↓
State Update
  ↓
Re-render
  ↓
Updated UI
```

## 🚀 Performance

### Optimizaciones Implementadas
- **Code splitting**: Vite hace automáticamente
- **Tree shaking**: Eliminación de código no usado
- **Minification**: Build de producción minificado
- **Lazy loading**: Imágenes con loading="lazy"
- **Memoization**: useCallback para funciones

### Métricas Objetivo
- **First Contentful Paint**: < 1.8s
- **Time to Interactive**: < 3.9s
- **Lighthouse Score**: > 90
- **Bundle Size**: < 200KB

## 🔒 Seguridad

### Medidas Implementadas
- **XSS Protection**: React sanitiza automáticamente
- **HTTPS**: Requerido en producción
- **No API Keys**: API pública sin autenticación
- **Input Validation**: Sanitización de queries

### No Implementado (Futuro)
- CSRF tokens
- Rate limiting
- Content Security Policy headers
- API authentication

## 📊 Comparación con Alternativas

### ¿Por qué React?
**vs Vue**: React tiene mayor adopción en el mercado laboral
**vs Angular**: React es más ligero y flexible
**vs Svelte**: React tiene mayor ecosistema y recursos

### ¿Por qué Vite?
**vs Create React App**: Vite es significativamente más rápido
**vs Webpack**: Setup más simple y HMR más rápido
**vs Parcel**: Mejor soporte para React y TypeScript

### ¿Por qué Tailwind?
**vs CSS Modules**: Desarrollo más rápido
**vs Styled Components**: Mejor performance
**vs Bootstrap**: Más flexible y moderno

### ¿Por qué Context API?
**vs Redux**: Más simple para proyectos pequeños
**vs Zustand**: No requiere biblioteca adicional
**vs Recoil**: Suficiente para este caso de uso

## 🔮 Futuras Mejoras Tecnológicas

### Corto Plazo
- [ ] React Router v6
- [ ] React Query para caching
- [ ] Framer Motion para animaciones

### Medio Plazo
- [ ] TypeScript para type safety
- [ ] Vitest para testing
- [ ] Storybook para documentación de componentes

### Largo Plazo
- [ ] Next.js para SSR
- [ ] Prisma para ORM
- [ ] tRPC para type-safe APIs

## 📚 Recursos de Aprendizaje

### Documentación Oficial
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)

### Cursos Recomendados
- React - The Complete Guide (Udemy)
- Tailwind CSS From Scratch (YouTube)
- JavaScript: Understanding the Weird Parts (Udemy)

### Blogs y Comunidades
- [dev.to/react](https://dev.to/t/react)
- [React Status Newsletter](https://react.statuscode.com/)
- [Tailwind CSS Blog](https://tailwindcss.com/blog)

## 📈 Estadísticas del Proyecto

- **Líneas de Código**: ~1,500+
- **Componentes**: 11
- **Hooks Personalizados**: 1
- **Servicios API**: 1
- **Archivos de Documentación**: 7
- **Dependencias**: 2 (producción), 14 (desarrollo)

---

**Stack actualizado**: Diciembre 2025
**Próxima revisión**: Enero 2026
