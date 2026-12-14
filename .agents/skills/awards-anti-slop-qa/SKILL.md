---
name: awards-anti-slop-qa
description: Usa esta skill para auditar dirección de arte, tipografía editorial, diseño adaptable y accesibilidad WCAG AA en la vitrina antes de publicar.
---

# Auditoría visual y de accesibilidad

Revisa la portada, la galería, la ficha y el formulario de voto con contenido realista. Incluye una captura muy clara, otra oscura, títulos largos y estados sin resultados.

## Criterios

- **Dirección de arte.** Identifica el sitio destacado y la acción principal a primera vista. Comprueba que la retícula, la escala, el color y el recorte refuercen esa jerarquía. Señala adornos repetitivos que compitan con las obras. Distingue Nominee y SOTD mediante texto además del color.
- **Tipografía editorial.** Revisa ritmo vertical, saltos de línea, acentos y descendentes. Aplica `font-variant-numeric: tabular-nums` a notas y contadores. Verifica que la fuente admita cifras tabulares y reserva espacio para `10.00` al cambiar desde `9.99`.
- **Pantallas pequeñas.** Para secciones de pantalla completa, declara `min-height: 100vh` seguido de `min-height: 100dvh`. Permite que el contenido crezca. Prueba a 320 px de ancho, con zoom al 200 %, teclado virtual y barras del navegador visibles y ocultas. Comprueba que se pueda votar sin desplazamiento horizontal.
- **Contraste WCAG AA.** Mide al menos 4.5:1 para texto normal y 3:1 para texto grande (18 pt o 14 pt en negrita). Exige 3:1 para los indicadores visuales necesarios para identificar controles y estados frente a colores adyacentes. Comprueba fondos animados en el fotograma menos favorable y añade un fondo sólido si hace falta.
- **Interacción.** Recorre filtros, fichas y votación con teclado. Verifica orden y visibilidad del foco, mensajes de error y acceso al contenido con movimiento reducido.

## Informe

Registra por hallazgo la ruta, el estado, el tamaño de pantalla, los pasos, la evidencia, el impacto y la corrección propuesta. Incluye los ratios medidos. Repite la prueba tras corregir y marca como pendiente todo lo que no hayas podido verificar.
