<template>
  <div class="inicio">
    <h1>Bienvenido a Recetas Deliciosas</h1>
    <p class="subtitle">Descubre las mejores recetas para cualquier ocasión</p>
    
    <section class="featured-recipes">
      <h2>Recetas Destacadas</h2>
      <div class="recipe-grid">
        <div 
          v-for="recipe in featuredRecipes" 
          :key="recipe.id" 
          class="recipe-card"
          @click="$router.push(`/receta/${recipe.id}`)"
        >
          <div class="recipe-image" :style="{ backgroundImage: `url(${recipe.image})` }"></div>
          <div class="recipe-info">
            <h3>{{ recipe.title }}</h3>
            <p class="recipe-description">{{ recipe.description }}</p>
            <div class="recipe-meta">
              <span class="author">Por {{ recipe.author }}</span>
              <span class="time">{{ recipe.time }} min</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <section class="categories-section">
      <h2>Explora por Categorías</h2>
      <div class="categories-grid">
        <router-link 
          v-for="category in categories" 
          :key="category.id" 
          :to="`/categorias/${category.slug}`"
          class="category-card"
        >
          <div class="category-icon">
            <i :class="category.icon"></i>
          </div>
          <h3>{{ category.name }}</h3>
          <p>{{ recipeCounts[category.id] || 0 }} recetas</p>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Inicio',
  data() {
    return {
      featuredRecipes: [
        {
          id: 1,
          title: 'Pasta Carbonara Clásica',
          description: 'La auténtica receta italiana de pasta carbonara con huevo, queso pecorino, panceta y pimienta negra.',
          author: 'María García',
          time: 25,
          image: '/src/assets/images/pastaCarbonara.avif'
        },
        {
          id: 2,
          title: 'Ensalada César Casera',
          description: 'Crujiente lechuga romana con aderezo cremoso, crutones y queso parmesano.',
          author: 'Carlos López',
          time: 15,
          image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
        },
        {
          id: 3,
          title: 'Tarta de Chocolate Sin Horno',
          description: 'Deliciosa tarta de chocolate con base de galletas y un suave relleno de chocolate y nata.',
          author: 'Ana Martínez',
          time: 30,
          image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
        }
      ],
      categories: [
        { id: 1, name: 'Desayunos', slug: 'desayunos', icon: 'fas fa-coffee' },
        { id: 2, name: 'Almuerzos', slug: 'almuerzos', icon: 'fas fa-utensils' },
        { id: 3, name: 'Cenas', slug: 'cenas', icon: 'fas fa-moon' },
        { id: 4, name: 'Postres', slug: 'postres', icon: 'fas fa-ice-cream' },
        { id: 5, name: 'Bebidas', slug: 'bebidas', icon: 'fas fa-glass-whiskey' },
        { id: 6, name: 'Vegetariano', slug: 'vegetariano', icon: 'fas fa-leaf' }
      ],
      recipeCounts: {
        1: 45, // desayunos
        2: 78, // almuerzos
        3: 62, // cenas
        4: 53, // postres
        5: 37, // bebidas
        6: 42  // vegetariano
      }
    };
  }
};
</script>

<style scoped>
.inicio {
  padding: 1rem 0;
}

h1 {
  text-align: center;
  color: var(--secondary-color);
  margin-bottom: 0.5rem;
}

.subtitle {
  text-align: center;
  color: #666;
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.featured-recipes {
  margin-bottom: 3rem;
}

h2 {
  color: var(--secondary-color);
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--primary-color);
  display: inline-block;
}

.recipe-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.recipe-card {
  background: white;
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--box-shadow);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.recipe-image {
  height: 200px;
  background-size: cover;
  background-position: center;
}

.recipe-info {
  padding: 1.25rem;
}

.recipe-info h3 {
  margin: 0 0 0.5rem 0;
  color: var(--secondary-color);
}

.recipe-description {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  /* Standard line-clamp for modern browsers */
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  /* Standard line-clamp for future compatibility */
  display: -webkit-box;
  line-clamp: 3;
  -webkit-box-orient: vertical;
}

.recipe-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: #888;
}

.categories-section {
  margin-top: 3rem;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.category-card {
  background: white;
  border-radius: var(--border-radius);
  padding: 1.5rem 1rem;
  text-align: center;
  text-decoration: none;
  color: var(--text-color);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: var(--box-shadow);
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  color: var(--primary-color);
}

.category-icon {
  font-size: 2rem;
  margin-bottom: 0.75rem;
  color: var(--primary-color);
}

.category-card h3 {
  margin: 0.5rem 0 0.25rem 0;
  font-size: 1.1rem;
}

.category-card p {
  margin: 0;
  font-size: 0.9rem;
  color: #666;
}

@media (max-width: 768px) {
  .recipe-grid {
    grid-template-columns: 1fr;
  }
  
  .categories-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
