<script setup lang="ts">
import type { Obra } from '@/router'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'

defineProps<{ obra: Obra | null }>()
const open = defineModel<boolean>('open', { required: true })
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent v-if="obra" class="max-w-3xl">
      <img :src="obra.imagen" :alt="obra.titulo" class="max-h-[60vh] w-full rounded-2xl object-contain" />
      <DialogHeader>
        <DialogTitle>{{ obra.titulo }}</DialogTitle>
        <DialogDescription>{{ obra.fecha }} · {{ obra.material }}</DialogDescription>
      </DialogHeader>
    </DialogContent>
  </Dialog>
</template>