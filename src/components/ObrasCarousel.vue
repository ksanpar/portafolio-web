<script setup lang="ts">
import type { Obra } from '@/router'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'

defineProps<{ obras: Obra[] }>()
const emit = defineEmits<{ abrir: [obra: Obra] }>()
</script>

<template>
  <Carousel class="mx-auto w-full max-w-[90rem] xl:px-12 px-4 md:px-14" :opts="{ align: 'start', loop: true }">
<CarouselContent class="ml-0! py-10">
<CarouselItem v-for="obra in obras" :key="obra.id" class="basis-4/5 px-3! sm:basis-1/2 lg:basis-1/2 xl:basis-1/3">
        <button
          type="button"
          class="group relative block aspect-4/5 w-full overflow-hidden rounded-t-full transition-all duration-300
                 hover:z-20 hover:scale-110 hover:shadow-2xl focus-visible:z-20 focus-visible:scale-110"
          @click="emit('abrir', obra)"
        >
          <img :src="obra.imagen" :alt="obra.titulo" loading="lazy" class="size-full object-cover" />
          <div
            class="absolute inset-x-0 bottom-0 translate-y-full bg-linear-to-t from-black/90 to-black/30 p-4 pt-8 text-left text-white
                   opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100
                   group-focus-visible:translate-y-0 group-focus-visible:opacity-100
                   max-md:translate-y-0 max-md:opacity-100"
          >
            <h3 class="font-semibold">{{ obra.titulo }}</h3>
            <p class="text-sm">{{ obra.fecha }}</p>
            <p class="text-sm text-white/80">{{ obra.material }}</p>
          </div>
        </button>
      </CarouselItem>
    </CarouselContent>
    <CarouselPrevious class="hidden md:flex" />
    <CarouselNext class="hidden md:flex" />
  </Carousel>
</template>