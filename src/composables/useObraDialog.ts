import { ref } from 'vue'
import type { Obra } from '@/router'

export function useObraDialog() {
  const obra = ref<Obra | null>(null)
  const abierto = ref(false)
  const abrir = (o: Obra) => {
    obra.value = o
    abierto.value = true
  }
  return { obra, abierto, abrir }
}