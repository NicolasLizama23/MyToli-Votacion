# Landing temporal — My Toli / Premios Uber Eats 2026

Proyecto mobile-first creado con HTML, Bootstrap 5, CSS y JavaScript mínimo.

## Abrir en Visual Studio Code

1. Descomprime la carpeta `my-toli-votacion`.
2. Ábrela en Visual Studio Code: **Archivo → Abrir carpeta**.
3. Instala la extensión **Live Server**.
4. Haz clic derecho sobre `index.html` y selecciona **Open with Live Server**.

También puedes abrir `index.html` directamente en el navegador, aunque Live Server facilita las pruebas.

## Agregar el video

Guarda el video explicativo en:

`assets/video/como-votar-my-toli.mp4`

Recomendaciones:

- Formato: MP4 (H.264)
- Orientación: vertical 9:16
- Resolución sugerida: 1080 × 1920 px
- Peso ideal: menos de 15 MB
- Duración sugerida: 30–60 segundos

Cuando el archivo exista, el aviso de configuración bajo el video se ocultará automáticamente.

## Enlaces configurados

- Votación: `https://premiosubereats.cl/categories/`
- Local My Toli en Uber Eats: enlace entregado en el proyecto.

## Estructura

```text
my-toli-votacion/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    ├── img/
    └── video/
```

## Publicación posterior

La carpeta puede subirse directamente a un hosting estático como Netlify, GitHub Pages o el hosting del dominio. Antes de publicar, comprueba que el video esté dentro de `assets/video/` y prueba todos los botones desde un teléfono.
