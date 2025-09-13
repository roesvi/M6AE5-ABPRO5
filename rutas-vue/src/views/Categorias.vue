<template>
  <div class="categorias">
    <h1>Categorías de Recetas</h1>
    <p class="subtitle">Explora nuestras recetas por categoría</p>
    
    <div class="categories-container">
      <router-link 
        v-for="category in categories" 
        :key="category.id" 
        :to="`/categorias/${category.slug}`"
        class="category-card"
      >
        <div class="category-icon">
          <i :class="category.icon"></i>
        </div>
        <h2>{{ category.name }}</h2>
        <p>{{ category.recipeCount }} recetas</p>
      </router-link>
    </div>
    
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: 'Categorias',
  data() {
    return {
      categories: [
        { 
          id: 1, 
          name: 'Desayunos', 
          slug: 'desayunos', 
          icon: 'fas fa-coffee',
          recipeCount: 45
        },
        { 
          id: 2, 
          name: 'Almuerzos', 
          slug: 'almuerzos', 
          icon: 'fas fa-utensils',
          recipeCount: 78
        },
        { 
          id: 3, 
          name: 'Cenas', 
          slug: 'cenas', 
          icon: 'fas fa-moon',
          recipeCount: 62
        },
        { 
          id: 4, 
          name: 'Postres', 
          slug: 'postres', 
          icon: 'fas fa-ice-cream',
          recipeCount: 53
        },
        { 
          id: 5, 
          name: 'Bebidas', 
          slug: 'bebidas', 
          icon: 'fas fa-glass-whiskey',
          recipeCount: 37
        },
        { 
          id: 6, 
          name: 'Vegetariano', 
          slug: 'vegetariano', 
          icon: 'fas fa-leaf',
          recipeCount: 42
        }
      ]
    };
  }
};
</script>

<style scoped>
.categorias {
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

.categories-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.category-card {
  background: white;
  border-radius: var(--border-radius);
  padding: 2rem 1.5rem;
  text-align: center;
  text-decoration: none;
  color: var(--text-color);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: var(--box-shadow);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 200px;
}

.category-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  color: var(--primary-color);
}

.category-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: var(--primary-color);
  width: 70px;
  height: 70px;
  background-color: rgba(66, 185, 131, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-card h2 {
  margin: 0.5rem 0 0.25rem 0;
  font-size: 1.3rem;
  color: var(--secondary-color);
}

.category-card p {
  margin: 0;
  font-size: 0.9rem;
  color: #666;
}

@media (max-width: 768px) {
  .categories-container {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .category-card {
    padding: 1.5rem 1rem;
    min-height: 160px;
  }
  
  .category-icon {
    font-size: 2rem;
    width: 60px;
    height: 60px;
  }
}

@media (max-width: 480px) {
  .categories-container {
    grid-template-columns: 1fr;
  }
}
</style>
