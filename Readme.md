# Portfolio

- Abrir con npx live-server
- Abrir con extensión VSCODE Live Server (botón secundario).

## Color palette:

https://mycolor.space/?hex=%23F979D1&sub=1

#00d7c3 rgb(0, 215, 195)
#f979d1 rgb(249, 121, 209)
#66004c rgb(102, 0, 76)
#d8bfd8 rgb(216, 191, 216)

## Estilos

Estilo de la web retrogaming moderno

Todo el CSS vive en `scss/styles.css` y se edita directamente (no hay compilación Sass, aunque la carpeta se llame `scss`).

Fuentes (mismo sistema que Mensch-Maschine, cargadas desde Google Fonts en `index.html`):

| Variable         | Fuente                                   | Uso                                                                                                                                          |
| ---------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `--font-display` | Archivo Black                            | Títulos, siempre en mayúsculas                                                                                                               |
| `--font-body`    | Archivo                                  | Texto                                                                                                                                        |
| `--font-mono`    | IBM Plex Mono                            | Etiquetas pequeñas: empresa, dominios, estadísticas, pie                                                                                     |
| `--font-pixel`   | FreePixel (`assets/fonts/FreePixel.ttf`) | Menú, botones, "We come in peace", subtítulos de sección, nota de hover, labels del formulario, títulos de tarjetas del stack, modal Google+ |

## Typography scale (`scss/styles.css`)

Sistema tipográfico responsive basado en `rem + clamp()`.

| Variable          | Uso recomendado                                     |
| ----------------- | --------------------------------------------------- |
| `--fs-display-xl` | Hero principal (`.name`)                            |
| `--fs-display-lg` | Títulos de sección (`h3`)                           |
| `--fs-heading-lg` | Subtítulos grandes (`h2`, títulos destacados)       |
| `--fs-heading-md` | Subtítulos medios / llamadas (`#watchme`, tarjetas) |
| `--fs-heading-sm` | Subtítulos pequeños / labels destacados             |
| `--fs-heading-dialog` | Títulos de cajas y diálogos (contacto, privacidad, rol actual) |
| `--fs-title`      | Eyebrow / subtítulo compacto (`h6`)                 |
| `--fs-body-lg`    | Texto principal destacado (`.whoami`)               |
| `--fs-body-md`    | Texto base de UI / botones                          |
| `--fs-body-sm`    | Texto secundario / labels                           |
| `--fs-caption`    | Texto legal / copyright                             |
| `--fs-button`     | Texto de los botones arcade                         |
| `--fs-nav`        | Navegación principal                                |
| `--fs-social`     | Iconografía social                                  |

> Nota: Para tipografía principal evitar `px`, `vw` o `vh` directos. Usar siempre variables `--fs-*`.

## Servers

## Tasks

- Netlify (change url) - Buy domain
