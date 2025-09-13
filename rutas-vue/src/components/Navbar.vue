<template>
  <nav class="navbar">
    <div class="container">
      <router-link to="/" class="logo">
        <img src="../assets/utensils-solid.svg" alt="Logo" class="logo-icon">
        <span>Sabores del Mundo</span>
      </router-link>
      <ul class="nav-links">
        <li><router-link to="/">Inicio</router-link></li>
        <li>
          <router-link to="/categorias">Categorías</router-link>
          <ul class="dropdown">
            <li><router-link to="/categorias/desayunos">Desayunos</router-link></li>
            <li><router-link to="/categorias/almuerzos">Almuerzos</router-link></li>
            <li><router-link to="/categorias/cenas">Cenas</router-link></li>
            <li><router-link to="/categorias/postres">Postres</router-link></li>
            <li><router-link to="/categorias/bebidas">Bebidas</router-link></li>
            <li><router-link to="/categorias/vegetariano">Vegetariano</router-link></li>
          </ul>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.logo {
  display: flex;
  align-items: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: #e74c3c;
  text-decoration: none;
  transition: color 0.3s ease;
}

.logo:hover {
  color: #c0392b;
}

.logo-icon {
  width: 30px;
  height: 30px;
  margin-right: 10px;
  fill: currentColor;
}

.nav-links {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-links > li {
  position: relative;
  margin-left: 2rem;
}

.nav-links a {
  color: #333;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 0;
  position: relative;
  transition: color 0.3s ease;
}

.nav-links a:hover,
.nav-links a.router-link-exact-active {
  color: #e74c3c;
}

.nav-links a.router-link-exact-active:after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #e74c3c;
}

.dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  background-color: #fff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  padding: 0.5rem 0;
  min-width: 200px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: all 0.3s ease;
  z-index: 100;
}

.nav-links > li:hover .dropdown {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown li {
  padding: 0.5rem 1rem;
}

.dropdown a {
  display: block;
  padding: 0.5rem 1rem;
  color: #333;
  text-decoration: none;
  transition: background-color 0.3s ease;
}

.dropdown a:hover {
  background-color: #f8f9fa;
  color: #e74c3c;
}
</style>

<script>
export default {
  name: 'Navbar'
}
</script>
