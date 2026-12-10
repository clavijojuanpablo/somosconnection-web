# docs/

Índice para retomar el proyecto sin releerlo entero. Lee en este orden y **para en cuanto tengas lo que necesitas**:

| Orden | Archivo | Para qué | Tamaño aprox. |
| --- | --- | --- | --- |
| 1 | `ESTADO.md` | Dónde estamos, último trabajo, siguiente paso, trampas conocidas | ~1 k tokens |
| 2 | `MAPA.md` | Dónde está cada cosa y recetas para tareas comunes | ~1,5 k tokens |
| 3 | `BACKLOG.md` | Pendientes por prioridad, ideas aparcadas, lo descartado y lo que hay que confirmar con el cliente | ~5 k tokens (leer solo si vas a planificar) |
| 4 | `../CLAUDE.md` | Arquitectura y el porqué de cada decisión de diseño. Léelo por secciones, solo la de la zona que vas a tocar | ~9 k tokens |

Las carpetas `referencias/` (capturas de diseño y material del cliente) y `blogs/` (Word originales) son material de consulta: no se leen salvo que la tarea lo pida.

## Cómo mantenerlo

- **Al cerrar una sesión:** reescribe `ESTADO.md` (fecha, último trabajo, siguiente paso). No acumules historial: está en git.
- **Pendiente nuevo o resuelto:** tócalo en `BACKLOG.md`. Lo hecho se marca `[x]` y se borra en la sesión siguiente.
- **Decisión de diseño nueva** (qué es una sección, por qué se hizo así): va en `CLAUDE.md`, no aquí.
- **Cambia la estructura** (carpeta o archivo nuevo relevante): actualiza `MAPA.md`.
- Mantén los cuatro cortos. Si uno crece, divide por área en lugar de añadir párrafos.
