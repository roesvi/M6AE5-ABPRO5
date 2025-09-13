<template>
  <div class="author-profile">
    <div class="author-header">
      <div class="container">
        <div class="author-info">
          <div class="author-avatar">
            <img :src="author.avatar" :alt="author.name">
          </div>
          <div class="author-details">
            <h1>{{ author.name }}</h1>
            <p class="author-bio">{{ author.bio }}</p>
            <div class="author-stats">
              <div class="stat">
                <span class="stat-number">{{ author.recipesCount }}</span>
                <span class="stat-label">Recetas</span>
              </div>
              <div class="stat">
                <span class="stat-number">{{ author.followers }}</span>
                <span class="stat-label">Seguidores</span>
              </div>
              <div class="stat">
                <span class="stat-number">{{ author.following }}</span>
                <span class="stat-label">Siguiendo</span>
              </div>
            </div>
            <button class="follow-btn">
              <i class="fas fa-user-plus"></i> Seguir
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="author-content">
        <div class="author-tabs">
          <button 
            v-for="tab in tabs" 
            :key="tab.id" 
            :class="['tab-btn', { active: activeTab === tab.id }]"
            @click="activeTab = tab.id"
          >
            <i :class="tab.icon"></i> {{ tab.label }}
          </button>
        </div>

        <div class="tab-content">
          <!-- Recetas del autor -->
          <div v-if="activeTab === 'recipes'" class="recipes-grid">
            <div 
              v-for="recipe in author.recipes" 
              :key="recipe.id" 
              class="recipe-card"
              @click="$router.push(`/receta/${recipe.id}`)"
            >
              <div class="recipe-image" :style="{ backgroundImage: `url(${recipe.image})` }">
                <div class="recipe-category">{{ recipe.category }}</div>
              </div>
              <div class="recipe-info">
                <h3>{{ recipe.title }}</h3>
                <div class="recipe-meta">
                  <span class="time"><i class="far fa-clock"></i> {{ recipe.time }} min</span>
                  <span class="difficulty"><i class="fas fa-signal"></i> {{ recipe.difficulty }}</span>
                </div>
                <div class="recipe-rating">
                  <i class="fas fa-star" v-for="i in 5" :key="i" :class="{ 'filled': i <= recipe.rating }"></i>
                  <span>({{ recipe.reviews }})</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Acerca del autor -->
          <div v-else-if="activeTab === 'about'" class="about-section">
            <h2>Acerca de {{ author.name }}</h2>
            <div class="about-content">
              <div class="about-text">
                <p>{{ author.about }}</p>
                
                <div class="author-details-list">
                  <div class="detail-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <div>
                      <h4>Ubicación</h4>
                      <p>{{ author.location }}</p>
                    </div>
                  </div>
                  
                  <div class="detail-item">
                    <i class="fas fa-briefcase"></i>
                    <div>
                      <h4>Profesión</h4>
                      <p>{{ author.profession }}</p>
                    </div>
                  </div>
                  
                  <div class="detail-item">
                    <i class="fas fa-heart"></i>
                    <div>
                      <h4>Especialidad</h4>
                      <p>{{ author.specialty }}</p>
                    </div>
                  </div>
                  
                  <div class="detail-item">
                    <i class="fas fa-calendar-alt"></i>
                    <div>
                      <h4>Miembro desde</h4>
                      <p>{{ author.memberSince }}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="about-sidebar">
                <div class="skills">
                  <h3>Habilidades culinarias</h3>
                  <div class="skill" v-for="(skill, index) in author.skills" :key="index">
                    <div class="skill-info">
                      <span class="skill-name">{{ skill.name }}</span>
                      <span class="skill-percent">{{ skill.level }}%</span>
                    </div>
                    <div class="skill-bar">
                      <div class="skill-progress" :style="{ width: skill.level + '%' }"></div>
                    </div>
                  </div>
                </div>
                
                <div class="social-links">
                  <h3>Conecta con {{ author.firstName }}</h3>
                  <div class="social-buttons">
                    <a v-for="(social, index) in author.social" :key="index" :href="social.url" target="_blank" class="social-btn">
                      <i :class="social.icon"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Reseñas -->
          <div v-else-if="activeTab === 'reviews'" class="reviews-section">
            <div class="reviews-header">
              <div class="rating-summary">
                <div class="average-rating">
                  <span class="rating-number">{{ author.averageRating }}</span>
                  <div class="stars">
                    <i class="fas fa-star" v-for="i in 5" :key="i" :class="{ 'filled': i <= Math.round(author.averageRating) }"></i>
                  </div>
                  <span class="total-reviews">{{ author.reviewsCount }} reseñas</span>
                </div>
                
                <div class="rating-bars">
                  <div class="rating-bar" v-for="i in 5" :key="i">
                    <span class="star-count">{{ 5 - i + 1 }} <i class="fas fa-star"></i></span>
                    <div class="bar-container">
                      <div class="bar" :style="{ width: (author.ratings[5 - i] / author.reviewsCount * 100) + '%' }"></div>
                    </div>
                    <span class="rating-count">{{ author.ratings[5 - i] }}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="reviews-list">
              <div v-for="review in author.reviews" :key="review.id" class="review-card">
                <div class="reviewer">
                  <img :src="review.avatar" :alt="review.name" class="reviewer-avatar">
                  <div class="reviewer-info">
                    <h4>{{ review.name }}</h4>
                    <div class="review-rating">
                      <i class="fas fa-star" v-for="i in 5" :key="i" :class="{ 'filled': i <= review.rating }"></i>
                      <span class="review-date">{{ review.date }}</span>
                    </div>
                  </div>
                </div>
                <p class="review-text">{{ review.comment }}</p>
                <div class="review-actions">
                  <button class="like-btn">
                    <i class="far fa-thumbs-up"></i> Útil ({{ review.likes }})
                  </button>
                  <button class="reply-btn">
                    <i class="far fa-comment"></i> Responder
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
const sampleAuthor = {
  id: 1,
  name: 'María García',
  firstName: 'María',
  username: 'maria-garcia',
  avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  bio: 'Chef profesional con más de 10 años de experiencia en cocina italiana. Amante de los sabores auténticos y las recetas tradicionales.',
  about: 'Soy una apasionada de la cocina desde que era una niña, aprendiendo los secretos de la cocina italiana de mi abuela. Después de graduarme en la escuela de cocina, trabajé en varios restaurantes de renombre en Italia antes de decidir compartir mi conocimiento a través de mis recetas en línea. Creo que la buena comida tiene el poder de unir a las personas y crear momentos inolvidables.',
  location: 'Santiago, Chile',
  profession: 'Chef profesional y profesora de cocina',
  specialty: 'Cocina italiana y mediterránea',
  memberSince: 'Enero 2018',
  recipesCount: 42,
  followers: 1250,
  following: 86,
  averageRating: 4.8,
  reviewsCount: 124,
  ratings: {
    5: 98,
    4: 22,
    3: 3,
    2: 1,
    1: 0
  },
  skills: [
    { name: 'Cocina italiana', level: 95 },
    { name: 'Panadería', level: 88 },
    { name: 'Repostería', level: 82 },
    { name: 'Cocina vegetariana', level: 78 },
    { name: 'Cocina vegana', level: 70 }
  ],
  social: [
    { name: 'Instagram', icon: 'fab fa-instagram', url: '#' },
    { name: 'Facebook', icon: 'fab fa-facebook-f', url: '#' },
    { name: 'Twitter', icon: 'fab fa-twitter', url: '#' },
    { name: 'Pinterest', icon: 'fab fa-pinterest', url: '#' },
    { name: 'YouTube', icon: 'fab fa-youtube', url: '#' }
  ],
  recipes: [
    {
      id: 1,
      title: 'Pasta Carbonara Clásica',
      category: 'Italiana',
      time: 25,
      difficulty: 'Intermedio',
      rating: 5,
      reviews: 42,
      image: '/src/assets/images/pastaCarbonara.avif'
    },
    {
      id: 2,
      title: 'Risotto de Champiñones',
      category: 'Italiana',
      time: 35,
      difficulty: 'Intermedio',
      rating: 4,
      reviews: 28,
      image: '/src/assets/images/risottoChampiñones.avif'
    },
    {
      id: 3,
      title: 'Tiramisú Casero',
      category: 'Postres',
      time: 45,
      difficulty: 'Fácil',
      rating: 5,
      reviews: 36,
      image: '/src/assets/images/tiramisu.jpg'
    },
    {
      id: 4,
      title: 'Lasagna Tradicional',
      category: 'Italiana',
      time: 60,
      difficulty: 'Avanzado',
      rating: 5,
      reviews: 18,
      image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
    }
  ],
  reviews: [
    {
      id: 1,
      name: 'Ana Martínez',
      avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
      rating: 5,
      date: 'Hace 2 semanas',
      comment: '¡Increíbles recetas! La pasta carbonara se ha convertido en mi plato estrella para impresionar a mis invitados. Las instrucciones son muy claras y fáciles de seguir.',
      likes: 12
    },
    {
      id: 2,
      name: 'Carlos López',
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
      rating: 5,
      date: 'Hace 1 mes',
      comment: 'Siempre que necesito inspiración para cocinar, vengo a ver las recetas de María. El risotto de champiñones es espectacular, ¡mi familia lo pide todas las semanas!',
      likes: 8
    },
    {
      id: 3,
      name: 'Laura Sánchez',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
      rating: 4,
      date: 'Hace 2 meses',
      comment: 'Me encanta cómo explica cada paso. El tiramisú quedó delicioso, aunque me costó un poco conseguir el punto exacto del café. Seguiré practicando con sus consejos.',
      likes: 5
    }
  ]
};

export default {
  name: 'PerfilAutor',
  props: {
    nombre: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      author: {},
      activeTab: 'recipes',
      tabs: [
        { id: 'recipes', label: 'Recetas', icon: 'fas fa-utensils' },
        { id: 'about', label: 'Acerca de', icon: 'fas fa-user' },
        { id: 'reviews', label: 'Reseñas', icon: 'fas fa-star' }
      ]
    };
  },
  created() {
    // En una aplicación real, aquí harías una petición a la API
    // para obtener los datos del autor usando this.nombre
    this.loadAuthor();
    
    // Actualizar el título de la página
    document.title = `${this.author.name} | Recetas Deliciosas`;
  },
  methods: {
    loadAuthor() {
      // Simular carga de datos del autor
      // En una aplicación real, esto sería una llamada a la API con this.nombre
      
      // Mapeo de slugs de autor a sus datos
      const authors = {
        'maria-garcia': {
          id: 1,
          name: 'María García',
          username: 'maria-garcia',
          bio: 'Chef profesional con más de 10 años de experiencia en cocina italiana. Amante de los sabores auténticos y las recetas tradicionales. Ganadora del premio "Mejor Chef de Cocina Italiana" en 2022.',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
          coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
          location: 'Buenos Aires, Argentina',
          website: 'mariagarcia-cocina.com',
          joinDate: 'Enero 2018',
          recipesCount: 24,
          followers: 1250,
          following: 86,
          averageRating: 4.8,
          recipes: [
            { id: 1, title: 'Pasta Carbonara Clásica', image: '/src/assets/images/pastaCarbonara.avif', rating: 4.9, reviews: 124, time: 25 },
            { id: 4, title: 'Risotto de Champiñones', image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f', rating: 4.7, reviews: 89, time: 40 },
            { id: 5, title: 'Tiramisú Casero', image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f', rating: 4.9, reviews: 156, time: 60 }
          ],
          specialties: ['Cocina Italiana', 'Pastas Caseras', 'Salsas Tradicionales'],
          social: {
            instagram: '@mariagarcia.cocina',
            twitter: '@mariag_chef',
            youtube: 'Cocina con María'
          }
        },
        'carlos-lopez': {
          id: 2,
          name: 'Carlos López',
          username: 'carlos-lopez',
          bio: 'Chef especializado en cocina saludable y platos ligeros. Apasionado por los ingredientes frescos y de temporada. Creador del movimiento "Comer Rico y Sano".',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
          coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
          location: 'Santiago, Chile',
          website: 'carloslopezsaludable.com',
          joinDate: 'Marzo 2019',
          recipesCount: 18,
          followers: 890,
          following: 124,
          averageRating: 4.6,
          recipes: [
            { id: 2, title: 'Ensalada César Casera', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1', rating: 4.5, reviews: 89, time: 15 },
            { id: 6, title: 'Bowl de Quinoa', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c', rating: 4.4, reviews: 76, time: 20 },
            { id: 7, title: 'Smoothie Verde Energético', image: '/src/assets/images/smoothieVerde.jpg', rating: 4.7, reviews: 112, time: 10 }
          ],
          specialties: ['Comida Saludable', 'Platos Ligeros', 'Dietas Especiales'],
          social: {
            instagram: '@carloslopez.healthy',
            twitter: '@chefcarlitos',
            youtube: 'Cocina Saludable con Carlos'
          }
        },
        'ana-martinez': {
          id: 3,
          name: 'Ana Martínez',
          username: 'ana-martinez',
          bio: 'Repostera profesional especializada en postres sin horno y opciones sin gluten. Autora del libro "Dulces sin Culpa" y ganadora de MasterChef Repostería 2021.',
          avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
          coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
          location: 'Montevideo, Uruguay',
          website: 'anapostres.com',
          joinDate: 'Agosto 2020',
          recipesCount: 32,
          followers: 2100,
          following: 156,
          averageRating: 4.9,
          recipes: [
            { id: 3, title: 'Tarta de Chocolate Sin Horno', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c', rating: 4.9, reviews: 156, time: 30 },
            { id: 8, title: 'Cheesecake de Frutos Rojos', image: '/src/assets/images/CheesecakeFrutosRojos.jpg', rating: 4.8, reviews: 203, time: 45 },
            { id: 9, title: 'Galletas de Avena Sin Gluten', image: '/src/assets/images/galletas-de-avena-sin-gluten-.webp', rating: 4.7, reviews: 178, time: 25 }
          ],
          specialties: ['Postres Sin Horno', 'Repostería Sin Gluten', 'Dulces Saludables'],
          social: {
            instagram: '@anapostres',
            twitter: '@anapostres',
            youtube: 'El Rincón Dulce de Ana'
          }
        }
      };
      
      // Obtener el autor del mapeo o usar uno por defecto si no se encuentra
      this.author = authors[this.nombre] || authors['maria-garcia'];
      
      // Actualizar el título de la página
      document.title = `${this.author.name} | Recetas Deliciosas`;
    }
  },
  watch: {
    // Si el parámetro de la ruta cambia, cargar los nuevos datos
    $route() {
      this.loadAuthor();
    }
  }
};
</script>

<style scoped>
.author-profile {
  padding-bottom: 3rem;
}

.author-header {
  background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
  color: white;
  padding: 3rem 0;
  margin-bottom: 2rem;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 2.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.author-avatar {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  overflow: hidden;
  border: 5px solid white;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  flex-shrink: 0;
}

.author-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.author-details {
  flex: 1;
}

author-details h1 {
  margin: 0 0 0.5rem 0;
  font-size: 2.2rem;
  color: white;
}

.author-bio {
  margin: 0 0 1.5rem 0;
  font-size: 1.1rem;
  opacity: 0.9;
  max-width: 700px;
  line-height: 1.6;
}

.author-stats {
  display: flex;
  gap: 2.5rem;
  margin-bottom: 1.5rem;
}

.stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.9rem;
  opacity: 0.9;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.follow-btn {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 0.6rem 1.5rem;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.follow-btn:hover {
  background-color: #3aa876;
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.follow-btn i {
  font-size: 0.9rem;
}

.author-content {
  max-width: 1200px;
  margin: 0 auto;
  background: white;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.author-tabs {
  display: flex;
  border-bottom: 1px solid #eee;
  padding: 0 1.5rem;
  background-color: #f9f9f9;
}

.tab-btn {
  padding: 1.25rem 1.5rem;
  background: none;
  border: none;
  font-size: 1rem;
  font-weight: 600;
  color: #666;
  cursor: pointer;
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
}

.tab-btn i {
  font-size: 1.1rem;
}

.tab-btn:hover {
  color: #2c3e50;
}

.tab-btn.active {
  color: #42b983;
}

.tab-btn.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 3px;
  background-color: #42b983;
  border-radius: 3px 3px 0 0;
}

.tab-content {
  padding: 2rem 1.5rem;
}

/* Estilos para la sección de recetas */
.recipes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.recipe-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
  display: flex;
  flex-direction: column;
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.recipe-image {
  height: 180px;
  background-size: cover;
  background-position: center;
  position: relative;
}

.recipe-category {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.9);
  padding: 0.25rem 0.75rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #2c3e50;
}

.recipe-info {
  padding: 1.25rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.recipe-info h3 {
  margin: 0 0 0.75rem 0;
  font-size: 1.1rem;
  color: #2c3e50;
  line-height: 1.4;
  /* Standard line-clamp for modern browsers */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  /* Standard line-clamp for future compatibility */
  display: -webkit-box;
  line-clamp: 2;
  -webkit-box-orient: vertical;
}

.recipe-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 0.75rem;
}

.recipe-meta i {
  margin-right: 0.25rem;
  color: #42b983;
}

.recipe-rating {
  margin-top: auto;
  color: #ffc107;
  font-size: 0.9rem;
}

.recipe-rating span {
  color: #666;
  font-size: 0.8rem;
  margin-left: 0.5rem;
}

/* Estilos para la sección Acerca de */
.about-section {
  max-width: 1000px;
  margin: 0 auto;
}

.about-section h2 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
  position: relative;
  padding-bottom: 0.75rem;
}

.about-section h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background-color: #42b983;
  border-radius: 3px;
}

.about-content {
  display: flex;
  gap: 3rem;
  margin-top: 2rem;
}

.about-text {
  flex: 2;
}

.about-text p {
  color: #555;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.author-details-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.detail-item {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.detail-item i {
  font-size: 1.25rem;
  color: #42b983;
  margin-top: 0.25rem;
}

.detail-item h4 {
  margin: 0 0 0.25rem 0;
  font-size: 1rem;
  color: #2c3e50;
}

.detail-item p {
  margin: 0;
  color: #666;
  font-size: 0.95rem;
  line-height: 1.5;
}

.about-sidebar {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.skills, .social-links {
  background: #f9f9f9;
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
}

.skills h3, .social-links h3 {
  margin: 0 0 1.5rem 0;
  font-size: 1.2rem;
  color: #2c3e50;
  position: relative;
  padding-bottom: 0.75rem;
}

.skills h3::after, .social-links h3::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 40px;
  height: 2px;
  background-color: #42b983;
}

.skill {
  margin-bottom: 1.25rem;
}

.skill:last-child {
  margin-bottom: 0;
}

.skill-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.skill-name {
  font-size: 0.9rem;
  color: #444;
  font-weight: 500;
}

.skill-percent {
  font-size: 0.85rem;
  color: #666;
}

.skill-bar {
  height: 6px;
  background: #e0e0e0;
  border-radius: 3px;
  overflow: hidden;
}

.skill-progress {
  height: 100%;
  background: #42b983;
  border-radius: 3px;
  transition: width 1s ease-in-out;
}

.social-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.social-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #555;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  text-decoration: none;
}

.social-btn:hover {
  background: #42b983;
  color: white;
  transform: translateY(-3px);
}

/* Estilos para la sección de reseñas */
.reviews-section {
  max-width: 800px;
  margin: 0 auto;
}

.reviews-header {
  margin-bottom: 2.5rem;
}

.rating-summary {
  display: flex;
  align-items: center;
  gap: 3rem;
  background: #f9f9f9;
  padding: 2rem;
  border-radius: 10px;
  margin-bottom: 2rem;
}

.average-rating {
  text-align: center;
}

.rating-number {
  display: block;
  font-size: 3.5rem;
  font-weight: 700;
  color: #2c3e50;
  line-height: 1;
  margin-bottom: 0.5rem;
}

.stars {
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
  letter-spacing: 2px;
}

.stars .filled {
  color: #ffc107;
}

.total-reviews {
  display: block;
  font-size: 0.9rem;
  color: #666;
}

.rating-bars {
  flex: 1;
}

.rating-bar {
  display: flex;
  align-items: center;
  margin-bottom: 0.75rem;
}

.star-count {
  width: 50px;
  font-size: 0.9rem;
  color: #555;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.star-count i {
  color: #ffc107;
  font-size: 0.8rem;
}

.bar-container {
  flex: 1;
  height: 8px;
  background: #e0e0e0;
  border-radius: 4px;
  margin: 0 1rem;
  overflow: hidden;
}

.bar {
  height: 100%;
  background: #42b983;
  border-radius: 4px;
}

.rating-count {
  width: 30px;
  text-align: right;
  font-size: 0.85rem;
  color: #666;
}

.reviews-list {
  margin-top: 2rem;
}

.review-card {
  background: white;
  border-radius: 10px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
  border: 1px solid #eee;
}

.reviewer {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
}

.reviewer-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 1rem;
}

.reviewer-info h4 {
  margin: 0 0 0.25rem 0;
  color: #2c3e50;
  font-size: 1.05rem;
}

.review-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.review-rating i {
  color: #ffc107;
  font-size: 0.9rem;
}

.review-date {
  font-size: 0.85rem;
  color: #888;
}

.review-text {
  color: #444;
  line-height: 1.7;
  margin: 0 0 1.25rem 0;
}

.review-actions {
  display: flex;
  gap: 1rem;
}

.like-btn, .reply-btn {
  background: none;
  border: 1px solid #ddd;
  padding: 0.4rem 1rem;
  border-radius: 50px;
  font-size: 0.85rem;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
}

.like-btn:hover, .reply-btn:hover {
  background: #f5f5f5;
  color: #2c3e50;
}

.like-btn i, .reply-btn i {
  font-size: 0.9rem;
}

/* Estilos responsivos */
@media (max-width: 1200px) {
  .author-info {
    flex-direction: column;
    text-align: center;
    gap: 1.5rem;
  }
  
  .author-stats {
    justify-content: center;
  }
  
  .author-bio {
    margin: 0 auto 1.5rem;
  }
  
  .about-content {
    flex-direction: column;
    gap: 2rem;
  }
  
  .about-sidebar {
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .skills, .social-links {
    flex: 1;
    min-width: 300px;
  }
}

@media (max-width: 992px) {
  .rating-summary {
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }
  
  .rating-bars {
    width: 100%;
    max-width: 400px;
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .author-header {
    padding: 2rem 0;
  }
  
  .author-avatar {
    width: 140px;
    height: 140px;
  }
  
  .author-tabs {
    overflow-x: auto;
    padding: 0 1rem;
    -webkit-overflow-scrolling: touch;
  }
  
  .tab-btn {
    padding: 1rem 1.25rem;
    white-space: nowrap;
  }
  
  .tab-content {
    padding: 1.5rem 1rem;
  }
  
  .recipes-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }
  
  .author-details-list {
    grid-template-columns: 1fr;
  }
  
  .review-actions {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .like-btn, .reply-btn {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .author-avatar {
    width: 120px;
    height: 120px;
  }
  
  .author-details h1 {
    font-size: 1.8rem;
  }
  
  .author-bio {
    font-size: 1rem;
  }
  
  .author-stats {
    gap: 1.5rem;
  }
  
  .stat-number {
    font-size: 1.5rem;
  }
  
  .stat-label {
    font-size: 0.8rem;
  }
  
  .follow-btn {
    width: 100%;
    justify-content: center;
  }
  
  .recipes-grid {
    grid-template-columns: 1fr;
  }
  
  .rating-summary {
    padding: 1.5rem 1rem;
  }
  
  .rating-bar {
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .bar-container {
    order: 1;
    flex: 100%;
    margin: 0.25rem 0 0 0;
  }
}
</style>
