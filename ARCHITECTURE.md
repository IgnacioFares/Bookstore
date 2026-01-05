# Arquitectura del Proyecto BookStore

## 📁 Estructura de Carpetas

La arquitectura del proyecto sigue las mejores prácticas de React y está organizada para facilitar el mantenimiento y escalabilidad.

### `/src/components/`
Componentes React organizados por funcionalidad:

#### `/books/`
- **BookCard.jsx**: Tarjeta individual de libro con imagen, título, autor, precio y botón de compra
- **BookGrid.jsx**: Grid responsive que muestra múltiples libros con estados de carga
- **SearchBar.jsx**: Barra de búsqueda con categorías rápidas

#### `/cart/`
- **CartItem.jsx**: Item individual del carrito con controles de cantidad
- **CartSidebar.jsx**: Sidebar deslizable con el carrito completo

#### `/common/`
- **Icons.jsx**: Componentes de iconos SVG reutilizables

#### `/layout/`
- **Navbar.jsx**: Barra de navegación con contador del carrito
- **Footer.jsx**: Footer con información y enlaces

### `/src/context/`
Gestión de estado global usando React Context API:

- **CartContext.jsx**: Context para el carrito de compras
  - Estado del carrito
  - Operaciones CRUD
  - Persistencia en localStorage
  - Cálculos de totales

### `/src/pages/`
Páginas completas de la aplicación:

- **HomePage.jsx**: Página principal con hero, búsqueda, grid de libros y secciones

### `/src/services/`
Servicios para comunicación con APIs externas:

- **booksApi.js**: Funciones para interactuar con Open Library API
  - `searchBooks()`: Búsqueda de libros
  - `getBooksBySubject()`: Obtener libros por categoría
  - `getBookDetails()`: Detalles de un libro específico

### `/src/hooks/`
Custom hooks para lógica reutilizable:

- **useBooks.js**: Hook para gestionar el estado y operaciones de libros
  - Búsqueda
  - Carga por categoría
  - Estados de carga y error

### `/src/utils/`
Funciones utilitarias:

- **formatters.js**: Funciones para formatear datos
  - Formateo de precios
  - Truncado de texto
  - Validación de URLs

## 🎨 Diseño y Estilos

### Tailwind CSS
El proyecto utiliza Tailwind CSS con configuración personalizada:

- Colores primarios personalizados (primary-50 a primary-900)
- Diseño responsive mobile-first
- Utility classes para estilos consistentes

### Principios de Diseño
- **Responsive**: Mobile-first approach
- **Accesibilidad**: Uso de semántica HTML y ARIA labels
- **Consistencia**: Paleta de colores y espaciados uniformes
- **Performance**: Lazy loading de imágenes y optimización de renders

## 🔄 Flujo de Datos

```
Usuario → UI Component → Action
                          ↓
                    CartContext (Estado Global)
                          ↓
                    localStorage (Persistencia)

Usuario → SearchBar → HomePage
                        ↓
                    booksApi.js (Fetch)
                        ↓
                    Open Library API
                        ↓
                    BookGrid → BookCard
```

## 🎯 Patrones Implementados

### 1. Component Composition
Los componentes están diseñados para ser composables y reutilizables.

### 2. Separation of Concerns
- Componentes UI separados de la lógica de negocio
- Servicios API separados de componentes
- Context para estado global

### 3. Custom Hooks
Lógica compleja encapsulada en hooks personalizados para reutilización.

### 4. Props Drilling Prevention
Uso de Context API para evitar pasar props a través de múltiples niveles.

## 🚀 Mejoras Futuras

### Funcionalidades
- [ ] Autenticación de usuarios
- [ ] Wishlist/Lista de deseos
- [ ] Sistema de reviews y ratings
- [ ] Filtros avanzados (precio, año, idioma)
- [ ] Paginación de resultados
- [ ] Historial de compras
- [ ] Búsqueda avanzada con filtros múltiples

### Técnicas
- [ ] React Router para navegación
- [ ] Tests unitarios con Vitest
- [ ] Tests E2E con Playwright
- [ ] Optimización de imágenes
- [ ] PWA (Progressive Web App)
- [ ] Server-Side Rendering (SSR) con Next.js
- [ ] Integración con pasarela de pagos
- [ ] Internacionalización (i18n)

### Performance
- [ ] Code splitting
- [ ] Virtual scrolling para listas largas
- [ ] Image optimization con Next/Image
- [ ] Caching de API con React Query
- [ ] Service Workers para offline

## 📚 Recursos de Aprendizaje

- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Vite Documentation](https://vitejs.dev/)
- [Open Library API](https://openlibrary.org/developers/api)

## 🔧 Debugging

### Herramientas Útiles
- React DevTools (extensión de navegador)
- Redux DevTools (para state management más complejo)
- Network tab para inspeccionar llamadas API
- Console para logs y errores

### Problemas Comunes

1. **Imágenes no cargan**: Verifica la URL de Open Library API
2. **Carrito no persiste**: Revisa localStorage en DevTools
3. **API lenta**: Open Library puede ser lenta, considera implementar caching
4. **CORS errors**: La API de Open Library debería soportar CORS, pero verifica la configuración

## 📝 Convenciones de Código

### Nombres
- Componentes: PascalCase (ej: `BookCard.jsx`)
- Funciones: camelCase (ej: `searchBooks`)
- Constantes: UPPER_SNAKE_CASE (ej: `API_BASE_URL`)

### Estructura de Componentes
```jsx
// 1. Imports
import { useState } from 'react';
import Component from './Component';

// 2. Component Definition
export default function MyComponent({ prop1, prop2 }) {
  // 3. Hooks
  const [state, setState] = useState();
  
  // 4. Functions
  const handleClick = () => {};
  
  // 5. Effects
  useEffect(() => {}, []);
  
  // 6. Render
  return <div>...</div>;
}
```

### Comentarios
- JSDoc para funciones públicas
- Comentarios inline para lógica compleja
- README para documentación general

---

**Última actualización**: Diciembre 2025
