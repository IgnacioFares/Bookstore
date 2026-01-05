# 🤝 Guía de Contribución

## 🎯 Cómo Contribuir

Aunque este es un proyecto de portfolio personal, las contribuciones son bienvenidas. Aquí hay algunas formas de contribuir:

### 🐛 Reportar Bugs
1. Busca si el bug ya fue reportado en Issues
2. Si no existe, crea un nuevo Issue con:
   - Descripción clara del problema
   - Pasos para reproducir
   - Comportamiento esperado vs actual
   - Screenshots si es posible
   - Versión del navegador y OS

### ✨ Sugerir Mejoras
1. Abre un Issue con la etiqueta "enhancement"
2. Describe la característica propuesta
3. Explica por qué sería útil
4. Comparte ejemplos o mockups si los tienes

### 🔧 Contribuir Código

#### Proceso
1. **Fork** el repositorio
2. **Clone** tu fork localmente
   ```bash
   git clone https://github.com/tu-usuario/Proyecto2.git
   ```
3. **Crea una rama** para tu cambio
   ```bash
   git checkout -b feature/nombre-descriptivo
   ```
4. **Haz tus cambios** siguiendo las guías de estilo
5. **Commit** con mensajes descriptivos
   ```bash
   git commit -m "feat: añade filtro por precio"
   ```
6. **Push** a tu fork
   ```bash
   git push origin feature/nombre-descriptivo
   ```
7. **Abre un Pull Request** explicando tus cambios

#### Guías de Estilo

##### JavaScript/React
- Usa funciones flecha para componentes
- Nombres de componentes en PascalCase
- Nombres de funciones en camelCase
- Destructura props
- Usa hooks de React apropiadamente

```jsx
// ✅ Bueno
function BookCard({ book, onAdd }) {
  const handleClick = () => {
    onAdd(book);
  };
  
  return <div onClick={handleClick}>{book.title}</div>;
}

// ❌ Malo
function bookcard(props) {
  return <div onClick={() => props.onAdd(props.book)}>{props.book.title}</div>;
}
```

##### CSS/Tailwind
- Usa clases de Tailwind primero
- Agrupa clases lógicamente
- Usa responsive modifiers (sm:, md:, lg:)

```jsx
// ✅ Bueno
<div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md">

// ❌ Malo
<div className="flex bg-white gap-4 items-center shadow-md rounded-lg p-4">
```

##### Commits
Usa Conventional Commits:
- `feat:` - Nueva característica
- `fix:` - Corrección de bug
- `docs:` - Cambios en documentación
- `style:` - Cambios de formato (no afectan código)
- `refactor:` - Refactorización de código
- `test:` - Añadir o modificar tests
- `chore:` - Cambios en build, herramientas, etc.

Ejemplos:
```bash
feat: añade paginación a lista de libros
fix: corrige error en cálculo del total del carrito
docs: actualiza README con instrucciones de deployment
style: formatea código con prettier
refactor: simplifica lógica de búsqueda
```

### 📝 Mejorar Documentación
- Corrige typos
- Añade ejemplos
- Mejora explicaciones
- Traduce a otros idiomas

## 🧪 Testing

Antes de hacer un PR:
1. Verifica que el build funcione
   ```bash
   pnpm build
   ```
2. Prueba en modo preview
   ```bash
   pnpm preview
   ```
3. Verifica en diferentes navegadores
4. Prueba en móvil y desktop

## 📋 Checklist para Pull Requests

- [ ] El código sigue las guías de estilo
- [ ] Los cambios están bien comentados si es necesario
- [ ] La documentación está actualizada
- [ ] No hay warnings en la consola
- [ ] El build es exitoso
- [ ] La aplicación funciona correctamente
- [ ] Probado en al menos 2 navegadores
- [ ] Probado en móvil y desktop

## 🎨 Áreas de Contribución

### Funcionalidades Prioritarias
- [ ] React Router para navegación
- [ ] Página de detalles de libro
- [ ] Filtros avanzados
- [ ] Paginación
- [ ] Búsqueda con debounce
- [ ] Wishlist
- [ ] Sistema de reviews

### Mejoras de UI/UX
- [ ] Animaciones más suaves
- [ ] Microinteracciones
- [ ] Dark mode
- [ ] Mejores estados de loading
- [ ] Toasts/Notifications
- [ ] Confirmaciones de acciones

### Performance
- [ ] Lazy loading de componentes
- [ ] Optimización de imágenes
- [ ] Code splitting
- [ ] Caching de API
- [ ] Virtual scrolling

### Testing
- [ ] Tests unitarios con Vitest
- [ ] Tests de integración
- [ ] Tests E2E con Playwright
- [ ] Tests de accesibilidad

## 🌍 Internacionalización

Si quieres añadir soporte para otros idiomas:
1. Usa React i18next o similar
2. Crea archivos de traducción en `/locales/`
3. Traduce todos los textos visibles
4. Documenta el proceso

## 🔒 Seguridad

Si encuentras una vulnerabilidad de seguridad:
- **NO** abras un Issue público
- Contacta por email privado
- Describe el problema en detalle
- Da tiempo para solucionarlo antes de hacerlo público

## 📞 Contacto

- **Issues**: Para bugs y sugerencias
- **Discussions**: Para preguntas y conversaciones
- **Email**: [tu-email@example.com]
- **Twitter**: [@tu-usuario]

## 📄 Licencia

Al contribuir, aceptas que tus contribuciones serán licenciadas bajo la misma licencia MIT del proyecto.

## 🙏 Agradecimientos

Gracias por considerar contribuir a BookStore. Toda ayuda es apreciada, desde reportar bugs hasta proponer nuevas características.

---

**¡Esperamos tus contribuciones!** 💪🚀
