# Carpeta de entrada de material — Waiky Adventours

Aquí se dejan las fotos y los vídeos originales antes de publicarlos en el sitio.
El equipo los optimiza y los mueve a `src/assets/tours/`.

## Nombres de archivo

Usar el identificador del tour (el de la URL) más el tipo de archivo:

```
<tour>-cover.jpg      portada horizontal (la primera que se ve)
<tour>-1.jpg          foto de galería
<tour>-2.jpg          foto de galería
<tour>-video.mp4      vídeo vertical u horizontal
<tour>-poster.jpg     imagen fija del vídeo (mismo encuadre que el primer fotograma)
```

Ejemplos: `colca-1-dia-cover.jpg`, `colca-1-dia-1.jpg`, `colca-1-dia-video.mp4`.

Identificadores válidos (los 27 tours):

```
misti-aguada-blanca   misti-full-day        misti-chiguata
chachani-1-dia        chachani-2-dias       pichu-pichu-coronado
pichu-pichu-simbral   pichu-pichu-monte-blanco  coropuna
ampato                hualca-hualca         mismi
volcan-ubinas         rafting-rio-chili     bike-trail
escalada-en-roca      cuatrimotos-parque-de-las-rocas
sandboarding-la-joya  ruta-del-sillar       laguna-de-salinas
colca-1-dia           colca-convencional-2-dias
colca-trekking-2-dias colca-trekking-3-dias campina-arequipa
catarata-de-pillones  valle-de-majes
```

## Requisitos técnicos

| Tipo | Recomendado | Máximo |
|---|---|---|
| Portada | 1600 × 1200 px, JPG | 500 KB |
| Galería | 1600 px de ancho, JPG | 500 KB |
| Póster de vídeo | mismo encuadre que el vídeo | 220 KB |
| Vídeo | MP4 H.264, 720 × 1280 (vertical) o 1280 × 720 | 6 MB, 15–30 s |

- Enviar los originales sin retocar; el sitio los convierte a WebP y ajusta el tamaño.
- No usar capturas de pantalla ni imágenes de bancos de fotos.
- Evitar textos o logotipos incrustados en la imagen.

## Qué pasa después

1. Se ejecuta `npm run media:check` para validar nombres, pesos y dimensiones.
2. Se optimizan y se copian a `src/assets/tours/`.
3. Se declaran en `src/data/media.ts` (portada, galería y vídeo).
4. Se revisa la ficha en escritorio y móvil, en los cuatro idiomas.

Los tours que todavía no tienen portada muestran un marcador de posición en el sitio.
