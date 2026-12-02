export const scrollToSection = (selector: string) => {
  document.querySelector<HTMLElement>(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}