<script setup lang="ts">
import { contacto } from '@/data/contacto'

const trayectoria = [
  { anio: '2025', texto: 'Escribe aquí una exposición, premio o proyecto.' },
  { anio: '2024', texto: 'Otro hito de tu trayectoria.' },
]
</script>

<template>
  <section class="mx-auto grid max-w-5xl gap-10 px-4 py-12 md:grid-cols-[1fr_2fr]">

    <div class="space-y-4">
      <h1 class="text-4xl">{{ contacto.nombre }}</h1>
      <p>Cuenta en pocas líneas quién eres y qué te mueve a crear.</p>
      <ul class="space-y-2">
        <li v-for="t in trayectoria" :key="t.anio" class="flex gap-3">
          <span class="font-display font-semibold text-primary">{{ t.anio }}</span>
          <span>{{ t.texto }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>