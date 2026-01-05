# 📚 BookStore - Tienda Online de Libros

Una aplicación web moderna para vender libros en línea, construida con React, Vite y Tailwind CSS. Este proyecto utiliza la API gratuita de Open Library para obtener información de libros en tiempo real.

## ✨ Características

- 🔍 **Búsqueda de libros**: Busca libros por título, autor o género
- 🏷️ **Categorías**: Navega por diferentes categorías de libros
- 🛒 **Carrito de compras**: Añade libros al carrito con persistencia en localStorage
- 📱 **Diseño responsive**: Optimizado para móviles, tablets y escritorio
- 🎨 **UI moderna**: Interfaz elegante con Tailwind CSS
- ⚡ **Rendimiento**: Construido con Vite para una experiencia rápida

## 🏗️ Arquitectura del Proyecto

```
src/
├── components/
│   ├── books/           # Componentes relacionados con libros
│   │   ├── BookCard.jsx
│   │   ├── BookGrid.jsx
│   │   └── SearchBar.jsx
│   ├── cart/            # Componentes del carrito
│   │   ├── CartItem.jsx
│   │   └── CartSidebar.jsx
│   ├── common/          # Componentes reutilizables
│   │   └── Icons.jsx
│   └── layout/          # Componentes de layout
│       ├── Navbar.jsx
│       └── Footer.jsx
├── context/             # Context API
│   └── CartContext.jsx
├── pages/               # Páginas principales
│   └── HomePage.jsx
├── services/            # Servicios de API
│   └── booksApi.js
├── hooks/               # Custom hooks (futuro)
├── utils/               # Utilidades (futuro)
├── App.jsx
├── main.jsx
└── index.css
```

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js (versión 16 o superior)
- pnpm, npm o yarn

### Instalación

1. Clona el repositorio:
```bash
git clone <tu-repositorio>
cd Proyecto2
```

2. Instala las dependencias:
```bash
pnpm install
# o
npm install
```

3. Inicia el servidor de desarrollo:
```bash
pnpm dev
# o
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

### Compilar para producción

```bash
pnpm build
# o
npm run build
```

## 🛠️ Tecnologías Utilizadas

- **React 19.2** - Biblioteca de UI
- **Vite 7.2** - Build tool y dev server
- **Tailwind CSS 4.1** - Framework de CSS utility-first
- **Open Library API** - API gratuita de libros
- **LocalStorage** - Persistencia del carrito

## 📦 Dependencias Principales

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "tailwindcss": "^4.1.18"
}
```

## 🎯 Funcionalidades Implementadas

### Gestión de Libros
- Búsqueda de libros en tiempo real
- Filtrado por categorías populares
- Visualización en grid responsivo
- Imágenes de portadas desde Open Library
- Precios y ratings generados aleatoriamente (demo)

### Carrito de Compras
- Añadir/remover libros
- Actualizar cantidades
- Cálculo automático de totales
- Persistencia en localStorage
- Sidebar deslizable

### UI/UX
- Diseño responsive mobile-first
- Animaciones y transiciones suaves
- Estados de carga con skeletons
- Manejo de errores
- Mensajes de feedback al usuario

## 🔄 API Utilizada

Este proyecto utiliza la [Open Library API](https://openlibrary.org/developers/api), una API gratuita y abierta que proporciona:

- Búsqueda de libros
- Información detallada de libros
- Portadas de libros
- Datos de autores

## 📝 Notas de Desarrollo

- Los precios y ratings son generados aleatoriamente para propósitos de demostración
- El checkout es una simulación (no procesa pagos reales)
- Las imágenes se cargan desde Open Library CDN
- El proyecto está optimizado para ser incluido en un portfolio profesional

## 🤝 Contribuciones

Este es un proyecto de portfolio personal. Si encuentras algún bug o tienes sugerencias, siéntete libre de abrir un issue.

## 📄 Licencia

MIT License - Siéntete libre de usar este proyecto para tu propio portfolio.

---

**Desarrollado por [Tu Nombre]** - Proyecto Portfolio 2025
