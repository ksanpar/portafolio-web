<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { Minus, Plus, RotateCcw } from '@lucide/vue'
import { Button } from '@/components/ui/button'

defineProps<{ src: string; alt: string }>()
const ratio = defineModel<number>('ratio', { default: 1 })

const MIN = 1
const MAX = 4
const zoom = ref(1)
const caja = ref<HTMLElement | null>(null)

const arrastrando = ref(false)
let seMovio = false
let inicio = { x: 0, y: 0, left: 0, top: 0 }

function alCargar(e: Event) {
  const img = e.target as HTMLImageElement
  if (img.naturalWidth && img.naturalHeight) ratio.value = img.naturalWidth / img.naturalHeight
}

async function ajustar(nuevo: number) {
  const el = caja.value
  const cx = el ? (el.scrollLeft + el.clientWidth / 2) / el.scrollWidth : 0.5
  const cy = el ? (el.scrollTop + el.clientHeight / 2) / el.scrollHeight : 0.5
  zoom.value = Math.min(MAX, Math.max(MIN, Math.round(nuevo * 100) / 100))
  await nextTick()
  if (el) {
    el.scrollLeft = cx * el.scrollWidth - el.clientWidth / 2
    el.scrollTop = cy * el.scrollHeight - el.clientHeight / 2
  }
}

function alPulsar(e: PointerEvent) {
  seMovio = false
  const el = caja.value
  if (!el || zoom.value === 1 || e.pointerType !== 'mouse') return
  arrastrando.value = true
  inicio = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop }
  el.setPointerCapture(e.pointerId)
}

function alMover(e: PointerEvent) {
  const el = caja.value
  if (!arrastrando.value || !el) return
  const dx = e.clientX - inicio.x
  const dy = e.clientY - inicio.y
  if (Math.abs(dx) + Math.abs(dy) > 4) seMovio = true
  el.scrollLeft = inicio.left - dx
  el.scrollTop = inicio.top - dy
}

const alSoltar = () => { arrastrando.value = false }

function alHacerClic() {
  if (seMovio) { seMovio = false; return }
  if (zoom.value === 1) ajustar(2.5)
}

function alRueda(e: WheelEvent) {
  if (!e.ctrlKey) return
  e.preventDefault()
  ajustar(zoom.value - e.deltaY * 0.01)
}
</script>

<template>
  <div class="group relative w-full">
    <div
      ref="caja"
      class="w-full select-none overflow-auto rounded-2xl bg-muted/50"
      :class="zoom === 1 ? 'cursor-zoom-in' : arrastrando ? 'cursor-grabbing' : 'cursor-grab'"
      :style="{ aspectRatio: ratio }"
      @pointerdown="alPulsar"
      @pointermove="alMover"
      @pointerup="alSoltar"
      @pointercancel="alSoltar"
      @click="alHacerClic"
      @dblclick="ajustar(1)"
      @wheel="alRueda"
    >
      <img
        :src="src"
        :alt="alt"
        draggable="false"
        class="block h-auto max-w-none"
        :style="{ width: `${zoom * 100}%` }"
        @load="alCargar"
      />
    </div>

<div
  class="absolute bottom-3 right-3 flex gap-1 rounded-full bg-background/90 p-1 opacity-0 shadow-md transition-opacity duration-200
         group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 [@media(hover:none)]:opacity-100"
>
      <Button variant="ghost" size="icon-sm" aria-label="Alejar" :disabled="zoom <= MIN" @click="ajustar(zoom - 0.5)">
        <Minus />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Acercar" :disabled="zoom >= MAX" @click="ajustar(zoom + 0.5)">
        <Plus />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Restablecer zoom" :disabled="zoom === 1" @click="ajustar(1)">
        <RotateCcw />
      </Button>
    </div>
  </div>
</template>