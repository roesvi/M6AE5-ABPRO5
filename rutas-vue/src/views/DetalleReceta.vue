<template>
  <div class="recipe-detail">
    <div v-if="loading" class="loading-container">
      <div class="spinner"></div>
      <p>Cargando receta...</p>
    </div>
    
    <div v-else-if="error" class="error-message">
      <i class="fas fa-exclamation-triangle"></i>
      <p>{{ error }}</p>
      <router-link to="/" class="btn">Volver al inicio</router-link>
    </div>
    
    <div v-else>
      <div class="recipe-header">
      <div class="recipe-hero" :style="{ backgroundImage: `url(${recipe.image})` }">
        <div class="recipe-overlay">
          <div class="container">
            <div class="recipe-meta">
              <div class="recipe-category">
                <i :class="categoryIcon"></i>
                <span>{{ recipe.category }}</span>
              </div>
              <div class="recipe-rating">
                <i class="fas fa-star" v-for="i in 5" :key="i" :class="{ 'filled': i <= recipe.rating }"></i>
                <span>({{ recipe.reviewCount }})</span>
              </div>
            </div>
            <h1>{{ recipe.title }}</h1>
            <p class="recipe-author">
              <router-link :to="`/autor/${recipe.authorSlug}`" class="author-link">
                <i class="fas fa-user"></i> {{ recipe.author }}
              </router-link>
            </p>
            <div class="recipe-stats">
              <div class="stat">
                <i class="far fa-clock"></i>
                <span>{{ recipe.time }} min</span>
              </div>
              <div class="stat">
                <i class="fas fa-signal"></i>
                <span>{{ recipe.difficulty }}</span>
              </div>
              <div class="stat">
                <i class="fas fa-utensils"></i>
                <span>{{ recipe.servings }} porciones</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="recipe-content">
        <div class="recipe-description">
          <p>{{ recipe.description }}</p>
        </div>

        <div class="recipe-details">
          <div class="ingredients">
            <h3><i class="fas fa-shopping-basket"></i> Ingredientes</h3>
            <ul>
              <li v-for="(ingredient, index) in recipe.ingredients" :key="index">
                <input type="checkbox" :id="'ingredient-' + index">
                <label :for="'ingredient-' + index">{{ ingredient }}</label>
              </li>
            </ul>
          </div>

          <div class="instructions">
            <h3><i class="fas fa-list-ol"></i> Instrucciones</h3>
            <ol>
              <li v-for="(step, index) in recipe.instructions" :key="index">
                <div class="step-number">{{ index + 1 }}</div>
                <div class="step-content">{{ step }}</div>
              </li>
            </ol>
          </div>
        </div>

        <div class="recipe-notes" v-if="recipe.notes">
          <h3><i class="fas fa-lightbulb"></i> Notas del Chef</h3>
          <p>{{ recipe.notes }}</p>
        </div>

        <div class="recipe-tags">
          <router-link 
            v-for="tag in recipe.tags" 
            :key="tag" 
            :to="`/categorias/${tag.toLowerCase()}`"
            class="tag"
          >
            #{{ tag }}
          </router-link>
        </div>
      </div>

      <div class="author-card">
        <div class="author-avatar">
          <img :src="recipe.authorAvatar" :alt="recipe.author">
        </div>
        <div class="author-info">
          <h4>Acerca de {{ recipe.author }}</h4>
          <p>{{ recipe.authorBio }}</p>
          <router-link :to="`/autor/${recipe.authorSlug}`" class="btn">
            Ver más recetas
          </router-link>
        </div>
      </div>
      </div>
    </div>
  </div>
</template>

<script>
// Recetas de ejemplo
const sampleRecipes = [
  {
    id: 1,
    title: 'Pasta Carbonara Clásica',
    description: 'La auténtica receta italiana de pasta carbonara con huevo, queso pecorino, panceta y pimienta negra. Un plato cremoso y delicioso que se prepara en menos de 30 minutos.',
    author: 'María García',
    authorSlug: 'maria-garcia',
    authorBio: 'Chef profesional con más de 10 años de experiencia en cocina italiana. Amante de los sabores auténticos y las recetas tradicionales.',
    authorAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    time: 25,
    servings: 4,
    difficulty: 'Intermedio',
    category: 'Italiana',
    rating: 5,
    reviewCount: 124,
    image: '/src/assets/images/pastaCarbonara.avif',
    ingredients: [
      '400g de espaguetis',
      '200g de panceta o guanciale en cubos',
      '4 yemas de huevo',
      '1 huevo entero',
      '100g de queso pecorino rallado',
      'Pimienta negra recién molida',
      'Sal al gusto'
    ],
    instructions: [
      'Cocina la pasta en agua con sal al dente según las instrucciones del paquete.',
      'En un tazón, bate las yemas, el huevo entero, el queso pecorino y abundante pimienta negra.',
      'En una sartén grande, dora la panceta o guanciale a fuego medio hasta que esté crujiente. Retira del fuego y reserva con su grasa.',
      'Cuando la pasta esté lista, escúrrela, reservando un poco del agua de cocción. Añade la pasta caliente a la sartén con la panceta y su grasa, mezclando bien.',
      'Retira la sartén del fuego y añade la mezcla de huevo y queso, revolviendo rápidamente para que el calor residual de la pasta cocine los huevos sin que se cuajen. Si la salsa queda muy espesa, añade un poco del agua de cocción reservada.',
      'Sirve inmediatamente, espolvoreando con más queso rallado y pimienta negra al gusto.'
    ],
    notes: 'La clave para una buena carbonara es mezclar rápidamente la pasta con la salsa de huevo fuera del fuego para evitar que los huevos se cuajen. Si lo deseas, puedes añadir un poco de agua de la cocción para aligerar la salsa.',
    tags: ['Italiana', 'Pasta', 'Rápido', 'Clásicos']
  },
  {
    id: 2,
    title: 'Ensalada César Casera',
    description: 'Crujiente lechuga romana con aderezo cremoso, crutones y queso parmesano.',
    author: 'Carlos López',
    authorSlug: 'carlos-lopez',
    authorBio: 'Chef especializado en cocina saludable y platos ligeros. Apasionado por los ingredientes frescos y de temporada.',
    authorAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    time: 15,
    servings: 2,
    difficulty: 'Fácil',
    category: 'Ensaladas',
    rating: 4,
    reviewCount: 89,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1',
    ingredients: [
      '1 lechuga romana',
      '1 taza de crutones',
      '1/2 taza de queso parmesano rallado',
      '2 pechugas de pollo (opcional)',
      'Aceite de oliva, sal y pimienta al gusto'
    ],
    instructions: [
      'Lava y corta la lechuga en trozos medianos.',
      'Prepara el aderezo mezclando ajo picado, anchoas, mostaza, yema de huevo, jugo de limón, queso parmesano y aceite de oliva.',
      'Si usas pollo, sazona y cocina a la parrilla o sartén hasta que esté bien cocido.',
      'En un tazón grande, mezcla la lechuga con el aderezo, los crutones y el queso parmesano.',
      'Sirve con el pollo encima si lo deseas.'
    ],
    notes: 'Para una versión más saludable, puedes hacer tus propios crutones con pan integral y hornearlos en lugar de freírlos.',
    tags: ['Ensaladas', 'Fácil', 'Pollo', 'Vegetariana']
  },
  {
    id: 3,
    title: 'Tarta de Chocolate Sin Horno',
    description: 'Deliciosa tarta de chocolate con base de galletas y un suave relleno de chocolate y nata.',
    author: 'Ana Martínez',
    authorSlug: 'ana-martinez',
    authorBio: 'Repostera profesional especializada en postres sin horno y opciones sin gluten.',
    authorAvatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    time: 30,
    servings: 8,
    difficulty: 'Intermedio',
    category: 'Postres',
    rating: 5,
    reviewCount: 156,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c',
    ingredients: [
      '300g de galletas tipo Digestive',
      '150g de mantequilla derretida',
      '200g de chocolate negro',
      '500ml de nata para montar',
      '100g de azúcar glass',
      '1 cucharadita de esencia de vainilla'
    ],
    instructions: [
      'Tritura las galletas hasta hacerlas polvo y mézclalas con la mantequilla derretida.',
      'Pon esta mezcla en el fondo de un molde desmontable y aplástala bien para formar la base. Refrigera por 15 minutos.',
      'Mientras, derrite el chocolate al baño maría o en el microondas y deja que se enfríe un poco.',
      'Monta la nata con el azúcar glass y la esencia de vainilla hasta que esté firme.',
      'Incorpora el chocolate derretido a la nata montada con movimientos envolventes.',
      'Vierte esta mezcla sobre la base de galletas y alisa la superficie.',
      'Refrigera durante al menos 4 horas, preferiblemente toda la noche.',
      'Decora con virutas de chocolate o frutos rojos antes de servir.'
    ],
    notes: 'Puedes hacer esta tarta un día antes de servirla. Sácala del refrigerador 10 minutos antes de cortarla para que sea más fácil.',
    tags: ['Postres', 'Chocolate', 'Sin horno', 'Fácil']
  }
];

const recipeService = {
  getRecipeById(id) {
    return sampleRecipes.find(recipe => recipe.id === parseInt(id));
  }
};

export default {
  name: 'DetalleReceta',
  props: {
    id: {
      type: [String, Number],
      required: true
    }
  },
  data() {
    return {
      recipe: {},
      loading: true,
      error: null
    };
  },
  computed: {
    categoryIcon() {
      const icons = {
        'Italiana': 'fas fa-pizza-slice',
        'Mexicana': 'fas fa-pepper-hot',
        'Asiática': 'fas fa-utensils',
        'Postres': 'fas fa-ice-cream',
        'Ensaladas': 'fas fa-leaf',
        'Sopas': 'fas fa-utensil-spoon'
      };
      return icons[this.recipe.category] || 'fas fa-utensils';
    }
  },
  created() {
    this.loadRecipe();
  },
  watch: {
    // Si el ID de la ruta cambia, cargar los nuevos datos
    $route: {
      immediate: true,
      handler() {
        if (this.$route.params.id) {
          this.loadRecipe();
        }
      }
    }
  },
  methods: {
    async loadRecipe() {
      this.loading = true;
      this.error = null;
      
      try {
        // En una aplicación real, esto sería una llamada a una API
        // const response = await fetch(`/api/recipes/${this.id}`);
        // if (!response.ok) throw new Error('Receta no encontrada');
        // this.recipe = await response.json();
        
        // Simulando una llamada a la API
        await new Promise(resolve => setTimeout(resolve, 500)); // Simular retardo de red
        
        // Obtener la receta del servicio
        const recipe = recipeService.getRecipeById(parseInt(this.id));
        
        if (!recipe) {
          throw new Error('Receta no encontrada');
        }
        
        this.recipe = recipe;
        document.title = `${this.recipe.title} | Recetas Deliciosas`;
      } catch (error) {
        console.error('Error al cargar la receta:', error);
        this.error = error.message || 'Error al cargar la receta';
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>

<style scoped>
.loading-container {
  text-align: center;
  padding: 2rem;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid var(--primary-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-message {
  text-align: center;
  padding: 2rem;
  color: #d32f2f;
}

.error-message i {
  font-size: 3rem;
  margin-bottom: 1rem;
  display: block;
}

.error-message p {
  margin-bottom: 1.5rem;
}
.recipe-detail {
  padding-bottom: 3rem;
}

.recipe-header {
  margin-bottom: 2rem;
}

.recipe-hero {
  height: 400px;
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: flex-end;
}

.recipe-overlay {
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0) 100%);
  width: 100%;
  padding: 2rem 0;
  color: white;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.recipe-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  font-size: 0.9rem;
  opacity: 0.9;
}

.recipe-category, .recipe-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.2);
  padding: 0.25rem 0.75rem;
  border-radius: 50px;
  backdrop-filter: blur(5px);
}

.recipe-category i {
  color: #42b983;
}

.recipe-rating .filled {
  color: #ffc107;
}

.recipe-header h1 {
  font-size: 2.5rem;
  margin: 0 0 0.5rem 0;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.recipe-author {
  margin: 0 0 1.5rem 0;
  font-size: 1.1rem;
  opacity: 0.9;
}

.author-link {
  color: white;
  text-decoration: none;
  transition: color 0.3s ease;
}

.author-link:hover {
  color: #42b983;
  text-decoration: underline;
}

.recipe-stats {
  display: flex;
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.stat {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  backdrop-filter: blur(5px);
}

.stat i {
  color: #42b983;
}

.recipe-content {
  max-width: 900px;
  margin: 0 auto 3rem;
  background: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  padding: 2.5rem;
  position: relative;
  top: -50px;
}

.recipe-description {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #444;
  margin-bottom: 2.5rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 2rem;
}

.recipe-details {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 3rem;
  margin-bottom: 2.5rem;
}

.ingredients, .instructions {
  margin-bottom: 2rem;
}

h3 {
  color: var(--secondary-color);
  margin: 0 0 1.5rem 0;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

h3 i {
  color: var(--primary-color);
  font-size: 1.2rem;
}

.ingredients ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.ingredients li {
  margin-bottom: 0.75rem;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.ingredients input[type="checkbox"] {
  margin-top: 0.25rem;
  flex-shrink: 0;
  width: 1.1rem;
  height: 1.1rem;
  accent-color: var(--primary-color);
  cursor: pointer;
}

.ingredients label {
  cursor: pointer;
  transition: color 0.2s ease;
}

.ingredients input[type="checkbox"]:checked + label {
  color: #999;
  text-decoration: line-through;
}

.instructions ol {
  list-style: none;
  counter-reset: step-counter;
  padding: 0;
  margin: 0;
}

.instructions li {
  counter-increment: step-counter;
  margin-bottom: 1.5rem;
  display: flex;
  gap: 1rem;
  position: relative;
  padding-left: 1.5rem;
}

.step-number {
  position: absolute;
  left: 0;
  top: 0;
  width: 1.8rem;
  height: 1.8rem;
  background-color: var(--primary-color);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  font-weight: bold;
}

.step-content {
  padding-left: 0.5rem;
  line-height: 1.6;
}

.recipe-notes {
  background-color: #f9f9f9;
  border-left: 4px solid var(--primary-color);
  padding: 1.5rem;
  margin: 2rem 0;
  border-radius: 0 var(--border-radius) var(--border-radius) 0;
}

.recipe-notes h3 {
  margin-top: 0;
}

.recipe-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.tag {
  background-color: #f0f0f0;
  color: #555;
  padding: 0.35rem 0.9rem;
  border-radius: 50px;
  font-size: 0.85rem;
  text-decoration: none;
  transition: all 0.2s ease;
}

.tag:hover {
  background-color: var(--primary-color);
  color: white;
}

.author-card {
  display: flex;
  gap: 2rem;
  background: white;
  border-radius: var(--border-radius);
  box-shadow: var(--box-shadow);
  padding: 2rem;
  margin-bottom: 2rem;
}

.author-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  border: 3px solid var(--primary-color);
}

.author-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.author-info h4 {
  margin: 0 0 0.75rem 0;
  color: var(--secondary-color);
  font-size: 1.3rem;
}

.author-info p {
  color: #666;
  margin-bottom: 1.25rem;
  line-height: 1.6;
}

.btn {
  display: inline-block;
  background-color: var(--primary-color);
  color: white;
  padding: 0.6rem 1.25rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 500;
  transition: background-color 0.3s ease;
  border: none;
  cursor: pointer;
  font-size: 0.95rem;
}

.btn:hover {
  background-color: darken(#42b983, 10%);
}

@media (max-width: 992px) {
  .recipe-details {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .recipe-content {
    padding: 1.5rem;
    top: -30px;
  }
  
  .author-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

@media (max-width: 768px) {
  .recipe-hero {
    height: 350px;
  }
  
  .recipe-header h1 {
    font-size: 2rem;
  }
  
  .recipe-stats {
    flex-wrap: wrap;
    gap: 0.75rem;
  }
  
  .stat {
    font-size: 0.9rem;
    padding: 0.4rem 0.8rem;
  }
  
  .recipe-content {
    padding: 1.25rem;
    top: -20px;
  }
  
  h3 {
    font-size: 1.3rem;
  }
}

@media (max-width: 480px) {
  .recipe-hero {
    height: 300px;
  }
  
  .recipe-header h1 {
    font-size: 1.75rem;
  }
  
  .recipe-content {
    padding: 1rem;
    top: -15px;
  }
  
  .instructions li {
    padding-left: 2rem;
  }
  
  .step-number {
    width: 1.6rem;
    height: 1.6rem;
    font-size: 0.8rem;
  }
}
</style>
