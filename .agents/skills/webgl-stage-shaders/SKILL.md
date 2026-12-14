---
name: webgl-stage-shaders
description: Usa esta skill al integrar escenas Three.js/WebGL o shaders GLSL vinculados al scroll y al revisar su impacto en LCP y memoria.
---

# Escena WebGL progresiva

1. Renderiza en HTML el título y una imagen estática con dimensiones reservadas. Si es candidata a LCP, cárgala sin lazy loading y prioriza su descarga. Mantén los enlaces y controles en el DOM.
2. Difiere la importación dinámica de Three.js, la compilación GLSL y las texturas hasta que la imagen crítica se haya pintado y haya tiempo libre. Para escenas inferiores, espera también a que se aproximen al viewport con IntersectionObserver.
3. Superpón un canvas decorativo con `aria-hidden="true"` y `pointer-events: none`. Muestra la escena solo tras el primer fotograma correcto. Conserva la imagen si falla WebGL, se pierde el contexto o se solicita movimiento reducido.
4. Define `uniform float uProgress;` en el shader. Desde el ScrollTrigger de la sección, asigna `uniforms.uProgress.value = self.progress` en `onUpdate`. Usa `smoothstep(0.0, 1.0, uProgress)` para interpolar el efecto. Comparte el reloj de animación y evita crear materiales por fotograma.
5. Ajusta cámara, resolución y tamaño del renderer al cambiar el contenedor. Limita la densidad de píxeles según el rendimiento medido. Si solo cambia el scroll, renderiza bajo demanda. Pausa fuera de vista y con la pestaña oculta.
6. Al salir, cancela el bucle, desconecta observadores y elimina listeners y triggers propios. Libera geometrías, materiales, texturas de los uniforms y render targets con `dispose()`. Libera el renderer propio con `renderer.dispose()` y retira el canvas. Respeta los recursos compartidos y libera también las cargas que terminen después del desmontaje.

## Comprobación

Compara trazas de LCP en frío con la escena activada y desactivada. Comprueba el efecto al avanzar y retroceder por 0 %, 50 % y 100 %. Repite la navegación y revisa que los conteos de geometrías y texturas en `renderer.info.memory` se estabilicen.
