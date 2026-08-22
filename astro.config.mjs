// @ts-check
import { defineConfig } from 'astro/config';

// Portfolio v2 — Erika Mejías
//
// site + base son LO MÁS IMPORTANTE de este archivo.
// GitHub Pages sirve este repo en un subdirectorio, no en la raíz del dominio:
//
//   https://erive5.github.io/portfolio-v2/
//   \_______ site _______/\____ base ____/
//
// Si `base` no coincide con el nombre del repo, el HTML carga pero
// todos los CSS, JS e imágenes dan 404. Es el bug nº1 de Astro en Pages.
//
// Cuando llegue el momento de reemplazar el portfolio actual (hito 6),
// lo único que cambia aquí es: base: '/portfolio/'

export default defineConfig({
  site: 'https://erive5.github.io',
  base: '/portfolio-v2/',
  output: 'static',
  trailingSlash: 'ignore',
});
