<template>
  <div class="categoria-detalle">
    <div class="category-header">
      <h2>{{ categoryName }}</h2>
      <p class="recipe-count">{{ filteredRecipes.length }} recetas encontradas</p>
    </div>
    
    <div class="filters">
      <div class="search-box">
        <i class="fas fa-search"></i>
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="Buscar en esta categoría..."
          @input="filterRecipes"
        >
      </div>
      
      <div class="sort-options">
        <label>Ordenar por:</label>
        <select v-model="sortBy" @change="sortRecipes">
          <option value="newest">Más recientes</option>
          <option value="oldest">Más antiguas</option>
          <option value="prepTime">Tiempo de preparación</option>
          <option value="name">Nombre (A-Z)</option>
        </select>
      </div>
    </div>
    
    <div class="recipes-grid">
      <div 
        v-for="recipe in filteredRecipes" 
        :key="recipe.id" 
        class="recipe-card"
        @click="$router.push(`/receta/${recipe.id}`)"
      >
        <div class="recipe-image" :style="{ backgroundImage: `url(${recipe.image})` }"></div>
        <div class="recipe-info">
          <h3>{{ recipe.title }}</h3>
          <div class="recipe-meta">
            <span class="author">
              <i class="fas fa-user"></i> {{ recipe.author }}
            </span>
            <span class="time">
              <i class="far fa-clock"></i> {{ recipe.time }} min
            </span>
          </div>
          <p class="recipe-description">{{ truncate(recipe.description, 100) }}</p>
          <div class="recipe-footer">
            <div class="difficulty">
              <i class="fas fa-signal"></i> {{ recipe.difficulty }}
            </div>
            <div class="rating">
              <i class="fas fa-star" v-for="i in 5" :key="i" :class="{ 'filled': i <= recipe.rating }"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div v-if="filteredRecipes.length === 0" class="no-results">
      <i class="fas fa-search"></i>
      <h3>No se encontraron recetas</h3>
      <p>Intenta con otros términos de búsqueda</p>
    </div>
  </div>
</template>

<script>
const sampleRecipes = [
  // Desayunos
  {
    id: 1,
    title: 'Tostadas de Palta y Huevo',
    description: 'Deliciosas tostadas integrales con Palta machacado, huevo pochado y semillas de chía.',
    author: 'Sofía Ramírez',
    time: 15,
    category: 'desayunos',
    difficulty: 'Fácil',
    rating: 5,
    image: '/src/assets/images/tostadasPaltaHuevo.jpg'
  },
  {
    id: 2,
    title: 'Avena Durante la Noche',
    description: 'Avena en remojo con leche de almendras, frutos rojos y miel, lista para el desayuno.',
    author: 'Miguel Ángel',
    time: 5,
    category: 'desayunos',
    difficulty: 'Fácil',
    rating: 4,
    image: '/src/assets/images/avenaLeche.jpg'
  },
  {
    id: 3,
    title: 'Smoothie Bowl de Frutas',
    description: 'Batido espeso de frutas tropicales con granola y coco rallado por encima.',
    author: 'Ana Belén',
    time: 10,
    category: 'desayunos',
    difficulty: 'Fácil',
    rating: 4,
    image: '/src/assets/images/Smoothie-bowl-con-granola-2.webp'
  },

  // Almuerzos
  {
    id: 4,
    title: 'Ensalada César con Pollo',
    description: 'Clásica ensalada César con pechuga de pollo a la parrilla, crutones y aderezo casero.',
    author: 'Carlos López',
    time: 25,
    category: 'almuerzos',
    difficulty: 'Fácil',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 5,
    title: 'Wrap de Pollo al Curry',
    description: 'Tortilla de trigo rellena de pollo al curry, lechuga y salsa de yogur.',
    author: 'Laura Méndez',
    time: 20,
    category: 'almuerzos',
    difficulty: 'Fácil',
    rating: 4,
    image: '/src/assets/images/wrapPolloAlCurry.jpg'
  },
  {
    id: 6,
    title: 'Buddha Bowl de Quinoa',
    description: 'Bowl nutritivo con quinoa, Palta, boniato asado, garbanzos y aderezo de tahini.',
    author: 'Diego Vargas',
    time: 35,
    category: 'almuerzos',
    difficulty: 'Intermedio',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
  },

  // Cenas
  {
    id: 7,
    title: 'Salmón al Horno con Verduras',
    description: 'Filete de salmón al horno con patatas y espárragos, aderezado con limón y eneldo.',
    author: 'Marina Soler',
    time: 30,
    category: 'cenas',
    difficulty: 'Fácil',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 8,
    title: 'Tortilla de Calabacín',
    description: 'Tortilla española con calabacín, cebolla caramelizada y queso feta.',
    author: 'Javier Ruiz',
    time: 25,
    category: 'cenas',
    difficulty: 'Fácil',
    rating: 4,
    image: '/src/assets/images/tortillaCalabacin.jpg'
  },
  {
    id: 9,
    title: 'Pasta Integral con Champiñones',
    description: 'Pasta integral con salsa cremosa de champiñones, ajo y perejil fresco.',
    author: 'Lucía Torres',
    time: 20,
    category: 'cenas',
    difficulty: 'Fácil',
    rating: 4,
    image: '/src/assets/images/pastaChampiñones.jpg'
  },

  // Postres
  {
    id: 10,
    title: 'Tarta de Chocolate Negro',
    description: 'Tarta de chocolate negro sin harina con corazón de chocolate fundido.',
    author: 'Ana Martínez',
    time: 45,
    category: 'postres',
    difficulty: 'Intermedio',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 11,
    title: 'Coulant de Chocolate',
    description: 'Delicioso volcán de chocolate con helado de vainilla y frutos rojos.',
    author: 'Roberto Jiménez',
    time: 30,
    category: 'postres',
    difficulty: 'Intermedio',
    rating: 5,
    image: '/src/assets/images/coulantChocolate.jpg'
  },
  {
    id: 12,
    title: 'Mousse de Maracuyá',
    description: 'Ligera mousse de maracuyá con base de galleta y salsa de fruta de la pasión.',
    author: 'Elena Navarro',
    time: 35,
    category: 'postres',
    difficulty: 'Fácil',
    rating: 4,
    image: '/src/assets/images/mousseMaracuya.jpg'
  },

  // Bebidas
  {
    id: 13,
    title: 'Limonada de Frutilla',
    description: 'Refrescante limonada casera con puré de Frutillas y hojas de menta.',
    author: 'Sara Cortés',
    time: 10,
    category: 'bebidas',
    difficulty: 'Fácil',
    rating: 4,
    image: '/src/assets/images/limonadaFresa.png'
  },
  {
    id: 14,
    title: 'Smoothie Verde Energético',
    description: 'Batido saludable con espinacas, plátano, manzana verde y semillas de chía.',
    author: 'Pablo Méndez',
    time: 5,
    category: 'bebidas',
    difficulty: 'Fácil',
    rating: 5,
    image: '/src/assets/images/smoothieVerde.jpg'
  },
  {
    id: 15,
    title: 'Café Helado con Leche de Avena',
    description: 'Café espresso frío con leche de avena, hielo y un toque de canela.',
    author: 'Daniel Torres',
    time: 5,
    category: 'bebidas',
    difficulty: 'Fácil',
    rating: 5,
    image: '/src/assets/images/cafeHelado.jpg'
  },

  // Vegetariano
  {
    id: 16,
    title: 'Berenjenas a la Parmesana',
    description: 'Láminas de berenjena horneadas con salsa de tomate casera y queso mozzarella.',
    author: 'Carmen López',
    time: 40,
    category: 'vegetariano',
    difficulty: 'Intermedio',
    rating: 5,
    image: '/src/assets/images/berenjena-a-la-parmesana.jpg'
  },
  {
    id: 17,
    title: 'Curry de Garbanzos y Espinacas',
    description: 'Delicioso curry vegetariano con garbanzos, espinacas y leche de coco.',
    author: 'Raj Patel',
    time: 30,
    category: 'vegetariano',
    difficulty: 'Fácil',
    rating: 4,
    image: '/src/assets/images/curryGarbanzosEspinacas.jpg'
  },
  {
    id: 18,
    title: 'Hamburguesa de Lentejas',
    description: 'Hamburguesa vegana de lentejas con pan integral y vegetales frescos.',
    author: 'Laura Vega',
    time: 35,
    category: 'vegetariano',
    difficulty: 'Intermedio',
    rating: 4,
    image: '/src/assets/images/burgers-len.jpg'
  }
];

export default {
  name: 'CategoriaDetalle',
  props: {
    categoria: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      recipes: [],
      filteredRecipes: [],
      searchQuery: '',
      sortBy: 'newest',
      categoryNames: {
        'desayunos': 'Desayunos',
        'almuerzos': 'Almuerzos',
        'cenas': 'Cenas',
        'postres': 'Postres',
        'bebidas': 'Bebidas',
        'vegetariano': 'Vegetariano'
      },
      categoryIcons: {
        'desayunos': 'fas fa-coffee',
        'almuerzos': 'fas fa-utensils',
        'cenas': 'fas fa-moon',
        'postres': 'fas fa-ice-cream',
        'bebidas': 'fas fa-glass-whiskey',
        'vegetariano': 'fas fa-leaf'
      }
    };
  },
  computed: {
    categoryName() {
      return this.categoryNames[this.categoria] || this.categoria.charAt(0).toUpperCase() + this.categoria.slice(1);
    },
    categoryIcon() {
      return this.categoryIcons[this.categoria] || 'fas fa-utensils';
    }
  },
  created() {
    // Inicializar con todas las recetas
    this.recipes = [...sampleRecipes];
    // Filtrar por categoría
    this.filterRecipes();
  },
  methods: {
    filterRecipes() {
      // Primero filtrar por categoría
      let filtered = this.recipes.filter(recipe => 
        recipe.category === this.categoria || this.categoria === 'todos'
      );
      
      // Luego filtrar por búsqueda si hay texto
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase().trim();
        filtered = filtered.filter(recipe => {
          const searchText = `${recipe.title} ${recipe.description} ${recipe.author} ${recipe.difficulty}`.toLowerCase();
          return searchText.includes(query);
        });
      }
      
      // Finalmente ordenar
      this.sortRecipes(filtered);
    },
    
    sortRecipes(recipesToSort = []) {
      const sorted = [...recipesToSort];
      
      if (this.sortBy === 'newest') {
        sorted.sort((a, b) => b.id - a.id);
      } else if (this.sortBy === 'oldest') {
        sorted.sort((a, b) => a.id - b.id);
      } else if (this.sortBy === 'prepTime') {
        sorted.sort((a, b) => a.time - b.time);
      } else if (this.sortBy === 'name') {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
      }
      
      this.filteredRecipes = sorted;
    },
    truncate(text, maxLength) {
      if (text.length <= maxLength) return text;
      return text.substring(0, maxLength) + '...';
    }
  },
  watch: {
    categoria() {
      // Recargar recetas cuando cambia la categoría
      this.filterRecipes();
    },
    searchQuery() {
      // Volver a filtrar cuando cambia la búsqueda
      this.filterRecipes();
    },
    sortBy() {
      // Volver a ordenar cuando cambia el criterio de ordenación
      this.sortRecipes(this.filteredRecipes);
    }
  }
};
</script>

<style scoped>
.categoria-detalle {
  padding: 1rem 0;
}

.category-header {
  text-align: center;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, rgba(66, 185, 131, 0.1) 0%, rgba(255, 255, 255, 0.8) 100%);
  border-radius: var(--border-radius);
  border: 1px solid rgba(66, 185, 131, 0.2);
}

.category-header h2 {
  color: var(--secondary-color);
  margin: 0 0 0.5rem 0;
  font-size: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.recipe-count {
  color: #666;
  font-size: 1rem;
  margin: 0;
}

.filters {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.search-box {
  display: flex;
  align-items: center;
  background: white;
  border-radius: 50px;
  padding: 0.5rem 1rem;
  box-shadow: var(--box-shadow);
  flex: 1;
  max-width: 400px;
}

.search-box i {
  color: #999;
  margin-right: 0.5rem;
}

.search-box input {
  border: none;
  outline: none;
  width: 100%;
  font-size: 0.95rem;
  padding: 0.5rem 0;
  background: transparent;
}

.sort-options {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.sort-options label {
  font-size: 0.9rem;
  color: #666;
}

.sort-options select {
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
  font-size: 0.9rem;
  cursor: pointer;
  outline: none;
}

.recipes-grid {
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
  display: flex;
  flex-direction: column;
  height: 100%;
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.recipe-image {
  height: 180px;
  background-size: cover;
  background-position: center;
  background-color: #f5f5f5;
}

.recipe-info {
  padding: 1.25rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.recipe-info h3 {
  margin: 0 0 0.5rem 0;
  color: var(--secondary-color);
  font-size: 1.1rem;
}

.recipe-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: #888;
  margin-bottom: 0.75rem;
}

.recipe-meta i {
  margin-right: 0.25rem;
  color: var(--primary-color);
}

.recipe-description {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  flex: 1;
}

.recipe-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
  color: #777;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid #eee;
}

.difficulty i {
  margin-right: 0.25rem;
  color: var(--primary-color);
}

.rating {
  color: #ffc107;
}

.rating .filled {
  color: #ffc107;
}

.no-results {
  text-align: center;
  padding: 3rem 1rem;
  background: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
}

.no-results i {
  font-size: 3rem;
  color: #ddd;
  margin-bottom: 1rem;
}

.no-results h3 {
  color: var(--secondary-color);
  margin-bottom: 0.5rem;
}

.no-results p {
  color: #888;
  margin: 0;
}

@media (max-width: 768px) {
  .filters {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-box {
    max-width: 100%;
  }
  
  .sort-options {
    justify-content: flex-end;
  }
  
  .recipes-grid {
    grid-template-columns: 1fr;
  }
}
</style>
