# my-RPG-html-character-sheets

Hojas de personaje en HTML puro (sin backend). Un motor genérico interpreta reglas declaradas en datos; cada juego aporta su definición, no código en el núcleo.

## Carpetas

| Ruta | Uso |
|------|-----|
| `HTMLskeleton/masterHTML/` | Administrador (elegir sistema, personaje, exportar). Abrir con un servidor estático local. |
| `HTMLskeleton/parts/` | Fragmentos para componer exports sin un solo HTML gigante editable. |
| `HTMLskeleton/skeleton01.html` | Esquema anatómico del archivo de personaje portable. |
| `VampireV5/`, `DnD2024/`, `AlienEvolved/` | Hojas terminadas o borradores por sistema — no las toca el skeleton. |

## Cómo ver el administrador

Los módulos ES no cargan bien con `file://`. Desde la raíz del repo:

```bash
npx serve .
```

Luego abre `http://localhost:3000/HTMLskeleton/masterHTML/` (el puerto puede variar).

## Referencia

El formato de archivo portable (`#pc-data`, motor embebido, etc.) sigue la línea del bootcamp *Universal RPG Character Sheet Engines*. `VampireV5/Example-mara-voss.html` es un ejemplo completo generado con ese motor.