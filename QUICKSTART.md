# 🚀 Inicio Rápido - BookStore

## ⚡ Setup en 3 Pasos

### 1️⃣ Instalar Dependencias
```bash
pnpm install
```
*O usa `npm install` si prefieres npm*

### 2️⃣ Iniciar Servidor
```bash
pnpm dev
```

### 3️⃣ Abrir en Navegador
```
http://localhost:5173
```

¡Eso es todo! Tu tienda de libros ya está funcionando. 📚✨

---

## 📱 Funcionalidades para Probar

### Búsqueda de Libros
1. Usa la barra de búsqueda en la parte superior
2. Prueba: "Harry Potter", "Tolkien", "Shakespeare"
3. O haz clic en categorías rápidas

### Carrito de Compras
1. Haz clic en "Agregar" en cualquier libro
2. Observa el contador en el ícono del carrito (arriba derecha)
3. Haz clic en el ícono del carrito para ver el sidebar
4. Prueba +/- para cambiar cantidades
5. Prueba "Vaciar carrito"

### Diseño Responsive
1. Redimensiona la ventana del navegador
2. Prueba en diferentes tamaños
3. Abre DevTools (F12) y prueba diferentes dispositivos

---

## 🐛 Solución de Problemas

### El servidor no inicia
```bash
# Verifica que Node.js esté instalado
node --version  # Debería ser 16+

# Limpia y reinstala
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Página en blanco
```bash
# Limpia caché y reinicia
pnpm dev --force
```

### Imágenes no cargan
- Es normal, algunas imágenes de Open Library pueden fallar
- La aplicación muestra un placeholder automáticamente

---

## 📚 Siguientes Pasos

1. **Explora el código**: Ve a `src/` y revisa los componentes
2. **Lee la documentación**: Abre `README.md` para detalles
3. **Haz cambios**: Modifica colores en `tailwind.config.js`
4. **Deploy**: Sigue `DEPLOYMENT.md` para publicar

---

## 💬 ¿Preguntas?

- Lee `DEVELOPMENT.md` para guías de desarrollo
- Lee `ARCHITECTURE.md` para entender la estructura
- Revisa `PROJECT_SUMMARY.md` para un resumen completo

---

**¡Disfruta construyendo tu tienda de libros!** 🎉
