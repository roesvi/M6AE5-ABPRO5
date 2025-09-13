# 🍽️ Sabores del Mundo - Recetario Digital

Bienvenido a **Sabores del Mundo**, una aplicación web de recetas desarrollada con Vue.js 3 y Vue Router. Explora una amplia variedad de recetas organizadas por categorías, descubre nuevos platos y guarda tus favoritos.

## 🚀 Características

- 📱 Interfaz moderna y responsive
- 🔍 Navegación por categorías (desayunos, almuerzos, cenas, postres, bebidas)
- 👨‍🍳 Perfiles de chefs con sus recetas destacadas
- ⭐ Sistema de valoración de recetas
- 🔖 Fácil de usar y navegar

## 🛠️ Tecnologías Utilizadas

- Vue.js 3 - Framework JavaScript progresivo
- Vue Router - Para el enrutamiento de la aplicación
- Vite - Para el entorno de desarrollo y construcción
- CSS3 - Para los estilos personalizados
- Font Awesome - Para los iconos

## 📦 Instalación

1. Clona el repositorio:
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd rutas-vue
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre tu navegador en:
   ```
   http://localhost:5173
   ```

## 🏗️ Estructura del Proyecto

```
src/
├── assets/         # Imágenes y recursos estáticos
├── components/     # Componentes reutilizables
├── router/         # Configuración de rutas
├── views/          # Vistas principales
│   ├── Inicio.vue
│   ├── CategoriaDetalle.vue
│   ├── DetalleReceta.vue
│   └── PerfilAutor.vue
└── App.vue         # Componente raíz
```

## 🌐 Rutas Disponibles

- `/` - Página de inicio con recetas destacadas
- `/categorias` - Lista de categorías de recetas
- `/categorias/:categoria` - Recetas por categoría (ej: /categorias/postres)
- `/receta/:id` - Detalle de una receta específica
- `/autor/:nombre` - Perfil del autor con sus recetas

## 🎨 Personalización

Puedes personalizar fácilmente los estilos modificando los archivos CSS en los componentes. Los colores principales están definidos en las variables CSS:

```css
:root {
  --primary-color: #e74c3c;
  --primary-hover: #c0392b;
  --text-color: #333;
  --bg-color: #fff;
  --shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
```

## 📄 Licencia

Uso libre con fines educativos.

## ✨ Créditos

- Desarrollado por Roberto Escobar V.
- Iconos por [Font Awesome](https://fontawesome.com/)
- Imágenes de [Unsplash](https://unsplash.com/)

---

¡Disfruta cocinando con **Sabores del Mundo**! 🍳✨