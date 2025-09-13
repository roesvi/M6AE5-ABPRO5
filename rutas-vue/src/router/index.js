import { createRouter, createWebHistory } from 'vue-router';

// Lazy-loaded components
const Inicio = () => import('../views/Inicio.vue');
const Categorias = () => import('../views/Categorias.vue');
const DetalleReceta = () => import('../views/DetalleReceta.vue');
const PerfilAutor = () => import('../views/PerfilAutor.vue');
const CategoriaDetalle = () => import('../views/CategoriaDetalle.vue');

const routes = [
  {
    path: '/',
    name: 'Inicio',
    component: Inicio
  },
  {
    path: '/categorias',
    name: 'Categorias',
    component: Categorias,
    children: [
      {
        path: ':categoria',
        name: 'CategoriaDetalle',
        component: CategoriaDetalle,
        props: true
      }
    ]
  },
  {
    path: '/receta/:id',
    name: 'DetalleReceta',
    component: DetalleReceta,
    props: true
  },
  {
    path: '/autor/:nombre',
    name: 'PerfilAutor',
    component: PerfilAutor,
    props: true
  },
  {
    path: '/inicio',
    redirect: '/'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return { top: 0 };
  }
});

export default router;
