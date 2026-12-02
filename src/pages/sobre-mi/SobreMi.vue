<script setup lang="ts">
import { contacto } from '@/data/contacto'

const trayectoria = [

    { anio: '2025', texto: 'Exposición de autorretratos de alumnos de la asignatura “Dibujo: lenguaje y técnicas”, Ca Revolta (Valencia, España), organizada por Carolina Maestro' },
  { anio: '2023', texto: 'Retoño-arte: aprender enseñando, Iberflora, Feria Internacional de Planta y Flor, Paisajista, Tecnología y Bricojardin (Valencia, España) coordinado por Nuria Beneyto.' },
]
</script>

<template>
  <section class="mx-auto grid max-w-5xl gap-10 px-4 py-12 md:grid-cols-[1fr_2fr] ">

    <div class="space-y-4">
      <h1 class="text-4xl">{{ contacto.nombre }}</h1>
      <p>Jóven artista de 22 años proveniente de un pequeño pueblo lejano de Cataluña. Basa su arte en su propia exploración de identidad, mezclando y experimentando técnicas y métodos pero con una base reflexiva sobre la identidad espiritual. Su formación artística se basa en el grado de Bellas Artes en la Universidad Politécnica de Valencia.</p>
      <ul class="space-y-2">
        <li v-for="t in trayectoria" :key="t.anio" class="flex gap-3">
          <span class="font-display font-semibold text-primary">{{ t.anio }}</span>
          <span>{{ t.texto }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>