# Montreal Web

Vitrina web interactiva inspirada en CSS Design Awards para descubrir, nominar y valorar sitios. Esta versión inicial reúne las guías para construirla.

## Estructura del proyecto

```text
.
├── .agents/skills/
│   ├── kinetic-choreography/SKILL.md
│   ├── webgl-stage-shaders/SKILL.md
│   ├── awards-showcase-architect/SKILL.md
│   └── awards-anti-slop-qa/SKILL.md
└── README.md
```

## Uso

Invoca la skill correspondiente en Codex con su nombre precedido de `$`.

- [awards-showcase-architect](.agents/skills/awards-showcase-architect/SKILL.md) define envíos, premios, filtros y votación.
- [kinetic-choreography](.agents/skills/kinetic-choreography/SKILL.md) guía las transiciones y el movimiento accesible.
- [webgl-stage-shaders](.agents/skills/webgl-stage-shaders/SKILL.md) sincroniza escenas 3D con el desplazamiento y cuida el rendimiento.
- [awards-anti-slop-qa](.agents/skills/awards-anti-slop-qa/SKILL.md) orienta la revisión visual y de accesibilidad.

Ejemplo de solicitud para Codex

> Usa $awards-showcase-architect para diseñar el formulario de votación de un sitio nominado.
