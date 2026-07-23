# Portfolio de Mohamed Habbat

Portfolio profesional multipágina, desarrollado con React, TypeScript y Vite.
Presenta experiencia y proyectos orientados a backend, cloud, DevOps,
plataforma e infraestructura.

## Desarrollo local

Requisitos:

- Node.js 24
- pnpm 11.9.0

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Comprobaciones disponibles:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
```

## Política de dependencias

`pnpm-workspace.yaml` configura una antigüedad mínima de 10.080 minutos
(7 días) para todas las dependencias, incluidas las transitivas. Esto evita
incorporar automáticamente una publicación recién subida al registro.

## Publicación

El workflow de GitHub Actions genera el proyecto y prepara su despliegue en
GitHub Pages cuando se hace `push` a `main`. Antes de activarlo:

1. Crear o utilizar el repositorio `mamba595.github.io`.
2. En GitHub, seleccionar **GitHub Actions** como origen de Pages.
3. Revisar el contenido y hacer el primer `push` únicamente tras aprobarlo.

La compilación usa la ruta base `/`, adecuada para un repositorio de usuario de
GitHub Pages. Vite genera entradas HTML independientes para `/perfil/`,
`/proyectos/`, `/capacidades/`, `/formacion/` y `/contacto/`, de modo que las
rutas funcionan directamente sin depender de un router del lado del cliente.

## Contenido

Los datos de perfil están centralizados en `src/data/profile.ts` y los
proyectos en `src/data/projects.ts`. La tipografía local es IBM Plex Sans. No
se han añadido metadatos SEO, sitemap, robots ni datos estructurados.
