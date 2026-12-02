<script setup lang="ts">
import { AtSign, Mail, MapPin, Phone } from '@lucide/vue'
import { contacto } from '@/data/contacto'
</script>

<template>
  <footer id="contacto" class="tartan pb-8">
    <div class="lace" aria-hidden="true"></div>
<div class="mx-4 mt-6 flex max-w-xl flex-col gap-6 rounded-3xl bg-background/95 p-6 text-foreground sm:mx-auto md:flex-row md:justify-between">      <div>
        <h3 class="text-xl font-semibold">{{ contacto.nombre }}</h3>
        <p class="text-sm text-muted-foreground">Videoarte · Ilustración · Pintura</p>
      </div>
      <ul class="space-y-2 text-sm">
        <li class="flex items-center gap-2"><Mail class="size-4" />
          <a :href="`mailto:${contacto.email}`" class="hover:underline">{{ contacto.email }}</a></li>
        <li class="flex items-center gap-2"><Phone class="size-4" />{{ contacto.telefono }}</li>
        <li class="flex items-center gap-2"><MapPin class="size-4" />{{ contacto.ciudad }}</li>
        <!-- <li class="flex items-center gap-2"><AtSign class="size-4" /> -->
        <!-- <a :href="contacto.instagram" target="_blank" rel="noopener" class="hover:underline">Instagram</a> -->
     </ul>
    </div>
    <p class="mt-6 text-center text-xs text-white/80">© {{ new Date().getFullYear() }} {{ contacto.nombre }}</p>
  </footer>
</template>