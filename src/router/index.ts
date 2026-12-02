import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import Home from '@/pages/home/Home.vue'
import { categorias } from '@/data/categorias'

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        { path: '', name: 'home', component: Home },
        {
          path: 'obras',
          component: () => import('@/pages/obras/Obras.vue'),
          children: [
            { path: '', name: 'obras', component: () => import('@/pages/obras/ObrasLista.vue') },
            {
              path: ':categoria',
              name: 'categoria',
              component: () => import('@/pages/obras/ObrasLista.vue'),
              props: true,
              beforeEnter: (to) => categorias.some(c => c.slug === to.params.categoria) || { name: 'obras' },
            },
          ],
        },
        { path: 'sobre-mi', name: 'sobre-mi', component: () => import('@/pages/sobre-mi/SobreMi.vue') },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export type CategoriaSlug = 'videoarte' | 'ilustracion' | 'pintura'

export interface Categoria {
  slug: CategoriaSlug
  nombre: string
  imagen: string
}

export interface Obra {
  id: string
  titulo: string
  categoria: CategoriaSlug
  fecha: string
  material: string
  imagen: string
  videoEmbed?: string 
  enlace?: string
}

