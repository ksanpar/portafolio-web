<script setup lang="ts">
import { computed } from 'vue'
import { Play } from '@lucide/vue'
import type { CategoriaSlug } from '@/router'
import { categorias } from '@/data/categorias'
import { obras } from '@/data/obras'
import { useObraDialog } from '@/composables/useObraDialog'
import ObraDialog from '@/components/ObraDialog.vue'
import { Button } from '@/components/ui/button'

const props = defineProps<{ categoria?: CategoriaSlug }>()
const { obra, abierto, abrir } = useObraDialog()

const lista = computed(() => (props.categoria ? obras.filter(o => o.categoria === props.categoria) : obras))
const titulo = computed(() => categorias.find(c => c.slug === props.categoria)?.nombre ?? 'Todas las obras')
</script>

<template>
  <section class="mx-auto max-w-[90rem] px-4 py-12 xl:px-12">
    <h1 class="mb-6 text-center text-4xl">{{ titulo }}</h1>

    <div class="mb-8 flex flex-wrap justify-center gap-2">
      <Button as-child :variant="categoria ? 'outline' : 'default'">
        <RouterLink to="/obras">Todas</RouterLink>
      </Button>
      <Button v-for="c in categorias" :key="c.slug" as-child :variant="categoria === c.slug ? 'default' : 'outline'">
        <RouterLink :to="`/obras/${c.slug}`">{{ c.nombre }}</RouterLink>
      </Button>
    </div>

    <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <button v-for="o in lista" :key="o.id" type="button" class="group text-left" @click="abrir(o)">
        <div class="relative transition-transform duration-300 group-hover:-translate-y-1">
  <img
    :src="o.imagen"
    :alt="o.titulo"
    loading="lazy"
    class="aspect-4/5 w-full rounded-t-full border-4 border-card object-cover shadow-md"
  />
  <span v-if="o.categoria === 'videoarte'" class="pointer-events-none absolute inset-0 grid place-items-center">
    <span class="grid size-14 place-items-center rounded-full bg-black/50 text-white backdrop-blur-sm">
      <Play class="size-6 fill-white" />
    </span>
  </span>
</div>
        <h3 class="mt-3 text-lg font-semibold">{{ o.titulo }}</h3>
        <p class="text-sm text-muted-foreground">{{ o.fecha }} · {{ o.material }}</p>
      </button>
    </div>

    <ObraDialog v-model:open="abierto" :obra="obra" />
  </section>
</template>