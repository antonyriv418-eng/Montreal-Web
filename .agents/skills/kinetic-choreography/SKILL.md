---
name: kinetic-choreography
description: Usa esta skill al crear o revisar transiciones, titulares animados y secuencias de scroll con GSAP, ScrollTrigger, SplitText y Lenis.
---

# Coreografía de movimiento

1. Identifica qué debe leer primero el visitante. Mantén el contenido visible sin JavaScript y evita retrasar el elemento principal de la primera pantalla.
2. Registra ScrollTrigger y SplitText con GSAP. Usa `gsap.matchMedia()` para activar la coreografía solo con `(prefers-reduced-motion: no-preference)`. Con `prefers-reduced-motion: reduce`, conserva el scroll nativo y muestra directamente el estado final sin fijaciones ni paralaje.
3. Reutiliza la instancia de Lenis si existe. Si la creas, configura `autoRaf: false`, conecta su evento `scroll` a `ScrollTrigger.update` y llama a `lenis.raf(seconds * 1000)` desde el ticker de GSAP. Evita un segundo bucle de animación.
4. Espera a `document.fonts.ready` antes de dividir titulares por líneas. Usa SplitText con `autoSplit` y devuelve la animación desde `onSplit` para adaptarla al ancho. Conserva el nombre accesible y evita dividir enlaces interactivos.
5. Anima solo `transform`, `opacity` y `clip-path`. Para tipografía grande con máscara, aplica un `padding-bottom` estático inicial de `0.15em` al contenedor de cada línea y ajústalo según las descendentes de la fuente.
6. Actualiza las medidas con `ScrollTrigger.refresh()` tras cambios de composición. Al desmontar o cambiar la preferencia, revierte las animaciones y divisiones, retira los callbacks y destruye únicamente la instancia propia de Lenis.

## Comprobación

Prueba «Ágil y preciso» en una y dos líneas. Verifica acentos y descendentes, navegación por teclado y anclas. Cambia la preferencia de movimiento durante la sesión y vuelve a la ruta para detectar animaciones duplicadas.
