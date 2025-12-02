import { createRouter, createWebHistory } from 'vue-router'

import Inicio from '@/pages/index.vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import DashboardHome from '@/pages/dashboard/index.vue'
import Materias from '@/pages/dashboard/Materias.vue'
import Notas from '@/pages/dashboard/Notas.vue'
import Correos from '@/pages/dashboard/correos.vue' 
import Opciones from '@/pages/dashboard/Opciones.vue'
import Estadisticas from '@/pages/dashboard/Estadisticas.vue'

const routes = [
  {
    path: '/',
    name: 'Inicio',
    component: Inicio,
  },
  {
    path: '/dashboard',
    component: DashboardLayout,
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: DashboardHome,
      },
      {
        path: 'materias',
        name: 'Materias',
        component: Materias,
      },
      {
        path: 'notas',
        name: 'Notas',
        component: Notas,
      },
      {
        path: 'correos', 
        name: 'Correos',
        component: Correos,
      },
      {
        path: 'opciones',
        name: 'Opciones',
        component: Opciones,
      },
      {
        path: 'estadisticas',
        name: 'Estadísticas',
        component: Estadisticas,
      },
    ],
  },
  {
    path: '/:catchAll(.*)',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err)
    } else {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', Date.now())
      window.location.reload()
    }
  } else {
    console.error(err)
  }
})

router.afterEach((to) => {
  localStorage.removeItem('vuetify:dynamic-reload')
  document.title = `${to.name} | Colegio San Rafael`
})


export default router
