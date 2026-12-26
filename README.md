# ysantanaf.github.io

Web personal de Yeray Santana-Falcón, hecha con Jekyll. GitHub Pages la publica sola al actualizar `main`.

## Qué editar

| Para cambiar | Archivo |
| --- | --- |
| Publicaciones (con `doi`, el título enlaza al artículo) | `_data/publications.yml` |
| Novedades | `_data/news.yml` |
| Proyectos (un archivo por proyecto, cada uno crea su página `/projects/nombre/`) | `_projects/` |
| Líneas de trabajo | `_data/research.yml` |
| Experiencia, formación, competencias e idiomas | `_data/cv.yml` |
| Email, perfiles y ruta del PDF del CV | `_config.yml` |
| Texto de la portada | `index.md`, `en/index.md`, `fr/index.md` |
| Textos de menús, botones y títulos | `_data/ui.yml` |
| Colores y tipografía (variables al principio) | `assets/css/style.css` |

## Idiomas

La web está en español (`/`), inglés (`/en/`) y francés (`/fr/`). En `_data/`, un campo puede ser un texto simple, igual en todos los idiomas, o llevar `es`, `en` y `fr`. Si falta una traducción, se muestra el español.

Un proyecto nuevo solo necesita `_projects/nombre.md`. Para traducirlo, añade `_projects/en/nombre.md` y `_projects/fr/nombre.md` con `title`, `headline`, `subtitle`, `description`, `role`, `funding` y el texto.

El texto del proyecto se escribe en Markdown, sin colores ni estilos dentro: `assets/css/style.css` ya los adapta al modo oscuro y al claro. `_projects/masageh.md` sirve de ejemplo para figuras, tarjetas y equipo.

El botón «Descargar CV» aparece cuando existe `assets/pdf/CV_YeraySF_2026.pdf`.
