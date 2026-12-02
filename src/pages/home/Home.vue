<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import { Card, CardContent } from '@/components/ui/card'
import { categorias } from '@/data/categorias'
import ObrasCarousel from '@/components/ObrasCarousel.vue'
import ObraDialog from '@/components/ObraDialog.vue'
import { obras } from '@/data/obras'
import { useObraDialog } from '@/composables/useObraDialog'
import { contacto } from '@/data/contacto'

const { obra, abierto, abrir } = useObraDialog()
</script>

<template>
<section class="tartan relative flex min-h-[30vh] items-center justify-center overflow-hidden px-2 text-center xl:min-h-[40vh]">
  <div class="pointer-events-none absolute -left-16 -top-10 size-72 animate-float rounded-full bg-secondary opacity-60 blur-3xl"></div>
  <div class="pointer-events-none absolute -right-16 top-20 size-72 animate-float rounded-full bg-accent opacity-60 blur-3xl [animation-delay:2s]"></div>

  <div class="relative w-full">
    <h1 class="whitespace-nowrap font-display text-[6vw] italic leading-none text-primary-foreground drop-shadow-lg">
      {{ contacto.nombre }}
    </h1>
    <p class="mt-4 text-lg text-primary-foreground/90 drop-shadow md:text-2xl xl:text-3xl">
      ☆ Videoarte ✧ Ilustración ✧ Pintura ☆
    </p>
  </div>
</section>
    <section class="mx-auto max-w-[90rem] xl:px-12 px-4 py-16">
    <h2 class="mb-8 text-center text-5xl">Explora por técnica 𖦹</h2>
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
  <h2 class=" text-center text-5xl">Obras</h2>
    <h3 class=" text-center text-4xl">𓆝 𓆟 𓆞 𓆝 𓆟</h3>
  <ObrasCarousel :obras="obras" @abrir="abrir" />
</section>
<ObraDialog v-model:open="abierto" :obra="obra" />
</template>