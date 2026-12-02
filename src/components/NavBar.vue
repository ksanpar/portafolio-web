<script setup lang="ts">
import { ref } from 'vue'
import { Menu, X } from '@lucide/vue'
import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink,
  NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { Button } from '@/components/ui/button'
import { categorias } from '@/data/categorias'
import { scrollToSection } from '@/utils/scrollToSection'

const menuAbierto = ref(false)

const irAContacto = () => {
  menuAbierto.value = false
  scrollToSection('#contacto')
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
    <div class="mx-auto flex max-w-[90rem] xl:px-12 items-center justify-between px-4 py-4">
      <RouterLink to="/" class="font-display text-xl italic">Portafolio ⋆.ೃ࿔*:･</RouterLink>

      <NavigationMenu class="hidden md:flex">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink as-child :class="navigationMenuTriggerStyle()">
              <RouterLink to="/">Inicio</RouterLink>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Obras</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul class="grid w-52 gap-1 p-2">
                <li>
                  <NavigationMenuLink as-child><RouterLink to="/obras">Todas</RouterLink></NavigationMenuLink>
                </li>
                <li v-for="c in categorias" :key="c.slug">
                  <NavigationMenuLink as-child>
                    <RouterLink :to="`/obras/${c.slug}`">{{ c.nombre }}</RouterLink>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink as-child :class="navigationMenuTriggerStyle()">
              <RouterLink to="/sobre-mi">Sobre mí</RouterLink>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink as-child :class="navigationMenuTriggerStyle()">
              <button type="button" @click="irAContacto">Contacto</button>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <Button variant="ghost" size="icon" class="md:hidden" aria-label="Menú" @click="menuAbierto = !menuAbierto">
        <X v-if="menuAbierto" /><Menu v-else />
      </Button>
    </div>

    <nav v-if="menuAbierto" class="flex flex-col gap-2 border-t px-4 py-3 md:hidden">
      <RouterLink to="/" @click="menuAbierto = false">Inicio</RouterLink>
      <RouterLink to="/obras" @click="menuAbierto = false">Todas las obras</RouterLink>
      <RouterLink v-for="c in categorias" :key="c.slug" :to="`/obras/${c.slug}`"
        class="pl-4 text-sm text-muted-foreground" @click="menuAbierto = false">{{ c.nombre }}</RouterLink>
      <RouterLink to="/sobre-mi" @click="menuAbierto = false">Sobre mí</RouterLink>
      <button type="button" class="text-left" @click="irAContacto">Contacto</button>
    </nav>
  </header>
</template>