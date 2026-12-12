# René Alejandro Noa — sitio

Sitio del escultor cubano **René Alejandro Noa García** (Santiago de Cuba, 1987).

Referencia visual y de movimiento: [Hatter M5 de Mobirise](https://mobirise.com/extensions/hatterm5/). Se adaptaron sus recursos: apertura en columnas, máscaras de texto, revelados al hacer scroll, parallax y marquesina.

## Ver en local

```bash
cd ReneWeb
python3 -m http.server 8080
# abrir http://localhost:8080
```

No abras `index.html` con doble clic: el sitio carga `data/artista.json` por fetch y necesita un servidor.

## Estructura

```
ReneWeb/
├─ index.html
├─ assets/
│  ├─ css/site.css
│  ├─ js/site.js
│  └─ img/            # retratos, obras y vistas de sala
├─ data/artista.json  # contenido editable del sitio
├─ raw/               # HTML de prensa (local, no se publica)
└─ README.md
```

## Editar contenido

Todo el contenido vive en `data/artista.json`:

- `artist`: bio, formación, técnica, temas
- `works`: fichas de obra (título, año, técnica, imagen, alt, `shape`)
- `timeline`, `exhibitions`, `awards`, `press`
- `site.contact.email`: si se rellena, aparece el botón “Escribir”

Para añadir una obra: copia la imagen en `assets/img/`, añade un objeto a `works` y usa `shape: "wide"` si es horizontal.

## Animaciones

- Apertura en cinco columnas con cortina y escalonado.
- Titular del hero con máscaras de línea.
- Aparición de obras con `clip-path`, escala y `IntersectionObserver`.
- Parallax en el retrato del hero y en la sección “Sobre”.
- Línea de tiempo que se dibuja con el scroll.
- Marquesina infinita y menú móvil a pantalla completa.

Respeta `prefers-reduced-motion`.

## Imágenes

14 imágenes de prensa/cortesía, documentadas en `images` del JSON con crédito y fuente. **No están autorizadas para uso público**: hay que pedir permiso al artista y a los fotógrafos antes de publicar.

## Pendiente

- Contacto y redes oficiales.
- Títulos y años de varias piezas sin datar.
- Título de la instalación premiada en 2025.
- Originales en alta resolución.

## Galería y redes

- Galería masonry con 55 imágenes en `assets/img/galeria` y visor a pantalla completa (teclado, swipe, contador).
- Video del taller en `assets/video/reel.mp4`.
- Enlaces oficiales: Instagram `@noartbronze` y Facebook.
- Todas las imágenes llevan bordes redondeados y se adaptan a PC y móvil.

## Idioma

- Selector ES / EN en la cabecera (y en el menú móvil).
- Traduce textos estáticos y contenido del JSON (bio, obra, trayectoria, exposiciones, prensa).
- Guarda la preferencia en localStorage y admite el parámetro lang=en.
