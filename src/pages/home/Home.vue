<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { Card, CardContent } from '@/components/ui/card'
import { categorias } from '@/data/categorias'
import ObrasCarousel from '@/components/ObrasCarousel.vue'
import ObraDialog from '@/components/ObraDialog.vue'
import { obras } from '@/data/obras'
import { useObraDialog } from '@/composables/useObraDialog'

const { obra, abierto, abrir } = useObraDialog()
</script>

<template>
  <section class="relative overflow-hidden px-4 py-20 text-center">
    <div class="pointer-events-none absolute -left-16 -top-10 size-72 animate-float rounded-full bg-secondary opacity-70 blur-3xl"></div>
    <div class="pointer-events-none absolute -right-16 top-20 size-72 animate-float rounded-full bg-accent opacity-80 blur-3xl [animation-delay:2s]"></div>
    <h1 class="relative font-display text-5xl italic md:text-7xl">Katherina Sánchez-Bas</h1>
    <p class="relative mt-4 text-lg text-muted-foreground">Videoarte · Ilustración · Pintura</p>
  </section>
  <div class="tartan h-8"></div>
    <section class="mx-auto max-w-6xl px-4 py-16">
    <h2 class="mb-8 text-center text-3xl">Explora por técnica</h2>
    <div class="grid grid-cols-1 gap-6 md:grid-cols-3">
      <RouterLink v-for="c in categorias" :key="c.slug"
        :to="{ name: 'categoria', params: { categoria: c.slug } }" class="group">
        
        <Card class="overflow-hidden transition-shadow group-hover:shadow-xl">
          <CardContent class="space-y-2">
          
            <img :src="c.imagen" :alt="c.nombre" loading="lazy"
              class="aspect-4/3 w-full rounded-t-full object-cover transition-transform duration-500 group-hover:scale-105" />
            
            <h3 class="text-xl font-semibold">{{ c.nombre }}</h3>
            <span class="inline-flex items-center gap-1 text-sm font-medium">
              Ver obras <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </CardContent>
        </Card>
      </RouterLink>
    </div>
  </section>
  <section class="bg-muted/50 py-16">
  <h2 class="mb-4 text-center text-3xl">Obras</h2>
  <ObrasCarousel :obras="obras" @abrir="abrir" />
</section>
<ObraDialog v-model:open="abierto" :obra="obra" />
</template>