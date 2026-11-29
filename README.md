# Portafolio de Irvin Pineda

Portafolio de proyectos de BI hecho con Next.js y Tailwind CSS, con un diseño tipo perfil de Instagram.

## Correrlo en local

```bash
npm install
npm run dev
```

Se abre en http://localhost:3000.

## Dónde se edita el contenido

- `lib/datos.ts`: perfil, proyectos, experiencia, educación y certificaciones. Para agregar un proyecto basta con sumar un elemento a `proyectos`.
- `public/proyectos/`: imágenes de cada proyecto. La primera imagen de la lista es la portada en la cuadrícula.
- `public/perfil.jpg` y `public/cv-irvin-pineda.pdf`: foto y CV.

## Publicarlo

La forma más simple es Vercel: subir la carpeta a un repositorio de GitHub, importarlo en vercel.com y publicar. No necesita configuración extra.
