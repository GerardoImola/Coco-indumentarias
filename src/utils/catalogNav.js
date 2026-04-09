/** Desplaza la vista al bloque de productos (#novedades). */
export function scrollToNovedades() {
  document.getElementById('novedades')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
