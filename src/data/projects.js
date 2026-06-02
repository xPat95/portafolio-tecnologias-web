export const featuredProjects = [
  {
    name: 'Tienda de Camisolas Espanolas',
    screenshot: '/projects/camisolas.png',
    screenshotAlt: 'Captura de Tienda de Camisolas Espanolas',
    description:
      'Aplicacion full-stack para gestionar una tienda de camisolas de futbol, desarrollada con frontend en React, backend en Express y base de datos PostgreSQL. Incluye gestion de productos, clientes, ventas, reportes SQL y una version avanzada con autenticacion, roles, procedimientos almacenados y uso de ORM.',
    details: [
      'Proyecto full-stack principal.',
      'Frontend en React + Vite.',
      'Backend en Express.',
      'Base de datos PostgreSQL.',
      'Uso de Docker y Docker Compose.',
      'Reportes SQL.',
      'Version avanzada en branch proyecto-3.',
    ],
    technologies: [
      'React',
      'Vite',
      'JavaScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Docker',
      'Docker Compose',
      'SQL',
      'Sequelize',
      'Git',
      'GitHub',
    ],
    note:
      'Version avanzada disponible en la branch proyecto-3. No se enlaza main porque la version usada para el portafolio corresponde a esa rama especifica.',
    links: [
      {
        label: 'Ver repositorio',
        href: 'https://github.com/xPat95/proyecto2-bases-de-datos/tree/proyecto-3',
      },
    ],
  },
  {
    name: 'World Cup Sticker Tracker',
    screenshot: '/projects/stickers.png',
    screenshotAlt: 'Captura de World Cup Sticker Tracker',
    screenshotFit: 'contain',
    description:
      'Aplicacion para administrar un album digital de estampillas del Mundial 2026. El proyecto esta separado en frontend y backend, consume una API REST, permite consultar, filtrar, ordenar, actualizar estados, manejar repetidas y visualizar progreso del album.',
    details: [
      'Proyecto separado en frontend y backend.',
      'Frontend publicado en GitHub Pages.',
      'Backend desplegado en Render.',
      'API REST documentada con Swagger.',
      'CRUD, filtros, ordenamiento, paginacion y estadisticas.',
    ],
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Docker',
      'REST API',
      'Swagger',
      'GitHub Pages',
      'Render',
    ],
    note:
      'El backend esta desplegado en Render y puede tardar unos segundos en responder si el servicio esta dormido.',
    links: [
      {
        label: 'Ver demo',
        href: 'https://xpat95.github.io/proyecto1-world-cup-frontend/',
      },
      {
        label: 'Frontend',
        href: 'https://github.com/xPat95/proyecto1-world-cup-frontend',
      },
      {
        label: 'Backend',
        href: 'https://github.com/xPat95/proyecto1-world-cup-backend',
      },
      {
        label: 'Backend deploy',
        href: 'https://proyecto1-world-cup-backend.onrender.com',
      },
      {
        label: 'API Docs',
        href: 'https://proyecto1-world-cup-backend.onrender.com/docs',
      },
    ],
  },
  {
    name: 'Snake Game React + Vite',
    screenshot: '/projects/snake.png',
    screenshotAlt: 'Captura de Snake Game React + Vite',
    description:
      'Juego clasico de Snake desarrollado con React y Vite. Implementa manejo de estado, eventos de teclado, movimiento continuo, crecimiento de la serpiente, deteccion de colisiones, puntaje, estado de game over y reinicio de partida.',
    details: [
      'Proyecto frontend interactivo.',
      'React + Vite.',
      'Manejo de estado.',
      'Eventos de teclado.',
      'Colisiones.',
      'Puntaje.',
      'Game over y reinicio.',
    ],
    technologies: [
      'React',
      'Vite',
      'JavaScript',
      'CSS',
      'useState',
      'useEffect',
      'Git',
      'GitHub',
    ],
    links: [
      {
        label: 'Ver repositorio',
        href: 'https://github.com/xPat95/lab-snake-react-vite',
      },
    ],
  },
]
