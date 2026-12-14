# Montreal Web

Vitrina web interactiva inspirada en CSS Design Awards para descubrir, nominar y valorar sitios. Prototipo en Next.js (App Router), TypeScript y Tailwind CSS con un sitio del día y seis nominados ficticios.

## Estructura del proyecto

```text
.
├── app/                 # Portada, estilos, datos y movimiento
├── public/              # Imágenes WebP generadas para la demo
├── package.json
├── .agents/skills/
│   ├── kinetic-choreography/SKILL.md
│   ├── webgl-stage-shaders/SKILL.md
│   ├── awards-showcase-architect/SKILL.md
│   └── awards-anti-slop-qa/SKILL.md
└── README.md
```

## Desarrollo local

Usa Node.js 22 o 24.

```sh
npm ci
npm run dev
```

Abre http://localhost:3000. Ejecuta `npm run typecheck` para revisar los tipos y `npm run build` seguido de `npm start` para probar producción.

Edita `app/sites.ts` para cambiar la selección. Los filtros usan los parámetros `category` y `stack`. Los favoritos se guardan en localStorage. Lenis y GSAP comparten reloj. El efecto WebGL es opcional y se desactiva junto con el desplazamiento suave al solicitar movimiento reducido.

## Uso

Invoca la skill correspondiente en Codex con su nombre precedido de `$`.

- [awards-showcase-architect](.agents/skills/awards-showcase-architect/SKILL.md) define envíos, premios, filtros y votación.
- [kinetic-choreography](.agents/skills/kinetic-choreography/SKILL.md) guía las transiciones y el movimiento accesible.
- [webgl-stage-shaders](.agents/skills/webgl-stage-shaders/SKILL.md) sincroniza escenas 3D con el desplazamiento y cuida el rendimiento.
- [awards-anti-slop-qa](.agents/skills/awards-anti-slop-qa/SKILL.md) orienta la revisión visual y de accesibilidad.

Ejemplo de solicitud para Codex

> Usa $awards-showcase-architect para diseñar el formulario de votación de un sitio nominado.
