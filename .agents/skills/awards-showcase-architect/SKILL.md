---
name: awards-showcase-architect
description: Usa esta skill para modelar envíos de sitios, construir la galería y sus filtros o implementar nominaciones, premios y votaciones.
---

# Arquitectura de la vitrina

## Envíos y premios

Modela cada envío con identificador estable, título, URL canónica HTTP(S), autor o estudio, captura con texto alternativo, categoría, lista de tecnologías del stack y fecha de envío. Valida los campos en el servidor y detecta posibles duplicados por URL normalizada.

Separa la revisión del envío del reconocimiento público. Mantén los envíos pendientes fuera de la galería. Al aprobar uno, asígnale `Nominee`. Al otorgarle Site of the Day, registra `SOTD` y la fecha del premio, conservando la fecha de nominación. Restringe estas transiciones a responsables autorizados. Aplica las reglas editoriales del proyecto para elegir al ganador.

## Galería

- Usa identificadores estables en la URL, por ejemplo `?category=portfolio&stack=threejs&stack=gsap`.
- Por defecto, combina alternativas del mismo filtro con OR y cruza categoría y stack con AND. Filtra antes de paginar y vuelve a la primera página cuando cambien los criterios.
- Muestra filtros activos, cantidad de resultados y una acción para limpiarlos. Restaura la selección al volver desde la ficha de un sitio.

## Votación

Recoge UI, UX e Innovación por separado en el intervalo inclusivo `0.00–10.00`, con paso `0.01`. Etiqueta cada control y anuncia los errores junto al campo. Distingue un campo vacío de un cero válido.

Valida las tres notas también en el servidor. Guarda centésimas enteras de 0 a 1000 por sitio y votante. Haz idempotentes los reintentos del mismo voto. Calcula la media de cada dimensión con los votos válidos y redondea solo al mostrar dos decimales. Sin votos, muestra «Sin votos».

## Pruebas

Verifica el paso de Nominee a SOTD, filtros combinados sin resultados y navegación atrás. Acepta 0.00 y 10.00, rechaza -0.01, 10.01 y 8.125. Comprueba que reenviar una petición no duplique el conteo.
