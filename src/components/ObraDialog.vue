<script setup lang="ts">
import { computed, ref } from 'vue'
import { ExternalLink } from '@lucide/vue'
import type { Obra } from '@/router'
import ImagenZoom from '@/components/ImagenZoom.vue'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'

const props = defineProps<{ obra: Obra | null }>()
const open = defineModel<boolean>('open', { required: true })

const ratio = ref(1)
const ratioVisor = computed(() => (props.obra?.videoEmbed ? 16 / 9 : ratio.value))

// ancho de la burbuja = alto máximo de la obra × su proporción + el padding (3rem)
const ancho = computed(
  () =>
    `min(calc(100vw - 2rem), max(24rem, calc(min(70vh, calc(100vh - 17rem)) * ${ratioVisor.value} + 3rem)))`,
)
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent v-if="obra" class="max-h-[95vh] max-w-none! overflow-y-auto" :style="{ width: ancho }">
      <iframe
        v-if="obra.videoEmbed"
        :src="obra.videoEmbed"
        :title="obra.titulo"
        class="aspect-video w-full rounded-2xl"
        allowfullscreen
        loading="lazy"
      ></iframe>
      <ImagenZoom v-else v-model:ratio="ratio" :src="obra.imagen" :alt="obra.titulo" />

      <div class="space-y-2">
        <DialogHeader>
          <DialogTitle class="text-2xl">{{ obra.titulo }}</DialogTitle>
          <DialogDescription>{{ obra.fecha }} · {{ obra.material }}</DialogDescription>
        </DialogHeader>
        <Button v-if="obra.enlace" as-child variant="outline" class="w-fit">
          <a :href="obra.enlace" target="_blank" rel="noopener">Ver vídeo <ExternalLink /></a>
        </Button>
      </div>
    </DialogContent>
  </Dialog>
</template>