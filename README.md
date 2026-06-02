# Portafolio de Tecnologías Web

Portafolio final del curso de Tecnologías Web, desarrollado como una postulación simulada a una plaza Full-Stack Junior. El sitio presenta proyectos reales construidos durante el curso, con capturas, detalles técnicos y enlaces a los repositorios usados como evidencia académica.

## Autor

Pablo Toledo

## Stack utilizado

- React
- Vite
- JavaScript
- CSS
- Docker
- Docker Compose
- Git
- GitHub

## Proyectos incluidos

### Tienda de Camisolas Españolas

Aplicación full-stack para gestionar una tienda de camisolas de fútbol, con frontend en React + Vite, backend en Express, base de datos PostgreSQL, reportes SQL y entorno con Docker.

- Repositorio: https://github.com/xPat95/proyecto2-bases-de-datos/tree/proyecto-3

### World Cup Sticker Tracker

Aplicación para administrar un álbum digital de estampillas del Mundial 2026. Incluye frontend publicado, backend desplegado, API REST documentada con Swagger, filtros, ordenamiento, paginación y estadísticas.

- Repositorio frontend: https://github.com/xPat95/proyecto1-world-cup-frontend
- Repositorio backend: https://github.com/xPat95/proyecto1-world-cup-backend
- Demo: https://xpat95.github.io/proyecto1-world-cup-frontend/
- Backend: https://proyecto1-world-cup-backend.onrender.com
- Swagger: https://proyecto1-world-cup-backend.onrender.com/docs

### Snake Game React + Vite

Juego clásico de Snake desarrollado con React y Vite, con manejo de estado, eventos de teclado, colisiones, puntaje, game over y reinicio.

- Repositorio: https://github.com/xPat95/lab-snake-react-vite

## Instalación local

```bash
npm install
npm run dev
```

El proyecto queda disponible en:

```text
http://localhost:5173
```

## Docker

```bash
docker compose up --build
```

El contenedor expone Vite en:

```text
http://localhost:5173
```

## Build de producción

```bash
npm run build
```

## Estructura general

```text
.
|-- public/
|   `-- projects/
|       |-- camisolas.png
|       |-- stickers.png
|       `-- snake.png
|-- src/
|   |-- components/
|   |-- data/
|   |-- styles/
|   |-- App.jsx
|   `-- main.jsx
|-- Dockerfile
|-- docker-compose.yml
|-- package.json
`-- README.md
```

## Nota

Los repositorios enlazados se muestran como evidencia técnica de proyectos desarrollados durante el curso. Este portafolio centraliza su presentación para una postulación simulada Full-Stack Junior.
