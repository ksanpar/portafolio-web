import Home from "@/pages/home/Home.vue";
import { createRouter, createWebHashHistory } from "vue-router";


export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})

export type CategoriaSlug = 'videoarte' | 'ilustracion-digital' | 'pintura'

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
}