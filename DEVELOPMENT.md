# 🚀 Guía de Desarrollo - BookStore

## 📋 Comandos Principales

```bash
# Desarrollo
pnpm dev          # Inicia servidor de desarrollo en http://localhost:5173
pnpm build        # Construye para producción
pnpm preview      # Preview de la build de producción
pnpm lint         # Ejecuta ESLint

# Gestión de dependencias
pnpm install      # Instala todas las dependencias
pnpm add <pkg>    # Añade una nueva dependencia
pnpm add -D <pkg> # Añade una dependencia de desarrollo
```

## 🛠️ Tecnologías Clave

### React 19.2
- **Nuevas características**: Usa las últimas mejoras de React
- **Hooks**: useState, useEffect, useContext, useCallback
- **Context API**: Para estado global del carrito

### Vite 7.2
- **HMR**: Hot Module Replacement para desarrollo rápido
- **Build optimizado**: Bundling eficiente para producción
- **ES Modules**: Soporte nativo para módulos modernos

### Tailwind CSS 4.1
- **Utility-first**: Clases utilitarias para estilos rápidos
- **Responsive**: Breakpoints mobile-first (sm, md, lg, xl)
- **Customización**: Colores y configuración personalizada

## 🎨 Sistema de Colores

```js
// Colores primarios (rojo)
primary-50  → #fef2f2  (muy claro)
primary-100 → #fee2e2
primary-200 → #fecaca
primary-300 → #fca5a5
primary-400 → #f87171
primary-500 → #ef4444  (base)
primary-600 → #dc2626  (principal)
primary-700 → #b91c1c
primary-800 → #991b1b
primary-900 → #7f1d1d  (muy oscuro)
```

## 📱 Breakpoints Responsive

```css
sm:  640px   /* Móvil horizontal */
md:  768px   /* Tablet */
lg:  1024px  /* Laptop */
xl:  1280px  /* Desktop */
2xl: 1536px  /* Desktop grande */
```

## 🔧 Componentes Principales

### BookCard
```jsx
// Uso básico
<BookCard book={bookObject} />

// bookObject debe tener:
{
  id: string,
  title: string,
  author: string,
  coverUrl: string,
  price: number,
  rating: number
}
```

### CartContext
```jsx
// Uso del contexto
import { useCart } from './context/CartContext';

function MyComponent() {
  const { 
    cartItems,      // Array de items
    addToCart,      // Función para añadir
    removeFromCart, // Función para remover
    updateQuantity, // Función para actualizar cantidad
    clearCart,      // Función para vaciar
    getCartTotal,   // Función para obtener total
    getCartCount    // Función para obtener contador
  } = useCart();
}
```

## 🌐 API de Open Library

### Endpoints utilizados

```js
// Búsqueda de libros
GET https://openlibrary.org/search.json?q=<query>&limit=20

// Libros por categoría
GET https://openlibrary.org/subjects/<subject>.json?limit=20

// Detalles de libro
GET https://openlibrary.org/<book_id>.json

// Imágenes
GET https://covers.openlibrary.org/b/id/<cover_id>-L.jpg
```

### Mejores Prácticas con la API

1. **Caché**: Considera cachear resultados para evitar llamadas repetidas
2. **Rate Limiting**: Open Library puede tener límites, implementa retry logic
3. **Error Handling**: Siempre maneja errores de red
4. **Fallbacks**: Proporciona imágenes placeholder cuando no hay portada

## 🎯 Mejores Prácticas de React

### 1. Evita renders innecesarios
```jsx
// ✅ Bueno: usa useCallback para funciones
const handleClick = useCallback(() => {
  // lógica
}, [dependencies]);

// ✅ Bueno: usa useMemo para cálculos costosos
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);
```

### 2. Manejo de estados
```jsx
// ✅ Bueno: estado local para UI
const [isOpen, setIsOpen] = useState(false);

// ✅ Bueno: Context para estado global
const { cartItems } = useCart();

// ❌ Malo: No abuses del Context
// Solo usa Context para datos que realmente son globales
```

### 3. Componentes limpios
```jsx
// ✅ Bueno: componentes pequeños y enfocados
function BookCard({ book }) {
  return (
    <div>
      <BookImage src={book.coverUrl} />
      <BookInfo {...book} />
      <BookActions onAdd={() => addToCart(book)} />
    </div>
  );
}

// ❌ Malo: componentes gigantes con múltiples responsabilidades
```

## 🎨 Mejores Prácticas de Tailwind

### 1. Usa clases semánticas
```jsx
// ✅ Bueno: clases descriptivas
<button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg">

// ❌ Malo: demasiadas clases inline sin significado
<button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg">
```

### 2. Responsive design
```jsx
// ✅ Bueno: móvil primero
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

// Los estilos se aplican en orden creciente:
// Por defecto: 1 columna (móvil)
// md (768px+): 2 columnas (tablet)
// lg (1024px+): 4 columnas (desktop)
```

### 3. Extrae estilos repetidos
```jsx
// Si un conjunto de clases se repite mucho, considera:

// Opción 1: Componente reutilizable
function PrimaryButton({ children, onClick }) {
  return (
    <button 
      className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

// Opción 2: @apply en CSS (usar con moderación)
```

## 🐛 Debugging Tips

### React DevTools
```bash
# Instala la extensión de navegador
# Chrome: https://chrome.google.com/webstore
# Firefox: https://addons.mozilla.org

# Úsalo para:
- Inspeccionar árbol de componentes
- Ver props y state
- Analizar performance
- Grabar re-renders
```

### Console Logs Útiles
```jsx
// Para debugging de renders
useEffect(() => {
  console.log('Component rendered/updated');
  console.log('Current state:', state);
}, [state]);

// Para debugging de API calls
const fetchBooks = async () => {
  console.log('Fetching books...');
  const data = await api.getBooks();
  console.log('Books received:', data);
};
```

### LocalStorage Debugging
```js
// En la consola del navegador:

// Ver carrito actual
console.log(JSON.parse(localStorage.getItem('bookstoreCart')));

// Limpiar carrito
localStorage.removeItem('bookstoreCart');

// Ver todo el storage
console.log(localStorage);
```

## 📊 Performance Tips

### 1. Lazy Loading de Imágenes
```jsx
<img 
  src={book.coverUrl} 
  loading="lazy"  // ✅ Carga diferida
  alt={book.title}
/>
```

### 2. Optimiza re-renders
```jsx
// ✅ Memoriza componentes pesados
const MemoizedBookCard = memo(BookCard);

// ✅ Usa keys apropiadas en listas
{books.map(book => (
  <BookCard key={book.id} book={book} />  // ✅ ID único
))}
```

### 3. Code Splitting
```jsx
// Para cargas condicionales grandes
const HeavyComponent = lazy(() => import('./HeavyComponent'));

<Suspense fallback={<Spinner />}>
  <HeavyComponent />
</Suspense>
```

## 🔒 Seguridad

### 1. Sanitiza inputs
```jsx
// ✅ React ya sanitiza por defecto
<div>{userInput}</div>  // Safe

// ⚠️ Cuidado con dangerouslySetInnerHTML
<div dangerouslySetInnerHTML={{ __html: userInput }} />  // Peligroso
```

### 2. Valida datos de API
```jsx
// ✅ Siempre valida y proporciona fallbacks
const author = book.author_name?.[0] || 'Autor desconocido';
```

## 📚 Recursos Adicionales

### Documentación
- [React Docs](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [Open Library API](https://openlibrary.org/developers/api)

### Herramientas
- [React DevTools](https://react.dev/learn/react-developer-tools)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)

### Comunidad
- [React Discord](https://discord.gg/react)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/reactjs)
- [Dev.to React Tag](https://dev.to/t/react)

---

**Happy Coding! 🚀**
