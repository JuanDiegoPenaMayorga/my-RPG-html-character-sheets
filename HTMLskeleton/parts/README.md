# Fragmentos para armar hojas

Aquí irán piezas separadas del HTML monolítico de personaje (datos, motor embebido, plugins, estilos de hoja) para poder montar y versionar sin pegar 3000 líneas a mano.

Orden previsto al exportar, igual que en `skeleton01.html`:

1. `pc-data` — JSON del personaje + definición del sistema embebida o referenciada
2. motor — bundle del núcleo genérico
3. plugins — solo lo que ese personaje necesite
4. arranque — una llamada tipo `URPG.characterFile.boot()`

El administrador en `masterHTML/` juntará estas piezas; las hojas listas para jugar siguen en las carpetas del juego (`VampireV5/`, etc.).