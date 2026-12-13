# René Alejandro Noa — sitio

Sitio del escultor cubano **René Alejandro Noa García** (Santiago de Cuba, 1987).
Publicado en GitHub Pages: https://aurenox-global.github.io/rene-noa-web/

Referencia de movimiento: Hatter M5 de Mobirise (apertura en columnas, máscaras de texto, revelados al scroll, parallax).

## Ver en local

```bash
cd ReneWeb
python3 -m http.server 8080
# http://localhost:8080/
```

## Estructura

```
ReneWeb/
├─ index.html          # página principal
├─ galeria.html        # galería completa (55 imágenes + visor)
├─ style.css           # estilos del sitio
├─ app.js              # obras, revelados, visor y menú
├─ i18n.js             # textos ES/EN
├─ assets/
│  ├─ img/             # retratos, obra y galería
│  │  ├─ obra-nuevas/  # 7 obras de bronce (obra-1…7)
│  │  └─ galeria/      # 55 imágenes + poster del vídeo
│  └─ video/reel-2026.mp4
├─ data/artista.json   # contenido de la primera versión (histórico)
├─ raw/                # HTML de prensa (no se publica)
└─ webtestlocal/, webtestmix/  # prototipos locales, ignorados por git
```

## Editar contenido

- **Obras**: array `works` al inicio de `app.js` (título, año, técnica, imagen, nota).
- **Textos de secciones**: directamente en `index.html`.
- **Traducciones**: `i18n.js`.
- **Galería**: `gallery` en `app.js` elige las 8 fotos de portada; el visor completo está en `galeria.html` con las 55 imágenes de `assets/img/galeria`.

## Publicar

```bash
git add -A && git commit -m "…" && git push
```

GitHub Pages sirve la raíz de `master`.

## Pendiente

- Títulos y años reales de las 7 obras nuevas (ahora “Bronce I–VII”).
- Correo profesional para el botón de contacto (ahora solo Instagram/Facebook).
- Título de la instalación premiada en 2025.
- Autorización de uso de las imágenes de prensa (artista y fotógrafos).
- Originales en alta resolución para hero y fichas.

## Imágenes

Las 14 imágenes de prensa están documentadas en `data/artista.json` con crédito y fuente. **No están autorizadas para uso público** hasta confirmar permisos.
