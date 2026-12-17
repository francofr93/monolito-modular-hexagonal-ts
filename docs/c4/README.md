# Vistas C4 · hexagonal · TypeScript

Las vistas describen el sistema de reservas de aulas de este proyecto. Los cuatro módulos son Reservas, Espacios, Usuarios y Notificaciones.

| Nivel | Contenido | Imagen |
|---|---|---|
| 1 · Contexto | Usuario del campus y sistema de reservas. | [SVG](01-contexto.svg) · [PNG](01-contexto.png) |
| 2 · Contenedores | API Node.js con Express y archivo JSON opcional. | [SVG](02-contenedores.svg) · [PNG](02-contenedores.png) |
| 3 · Componentes | Colaboración dentro de la API. | [SVG](03-componentes.svg) · [PNG](03-componentes.png) |
| 4 · Código | Estructura del módulo Reservas. | [SVG](04-codigo.svg) · [PNG](04-codigo.png) |

## Relación con el código

Los contratos de entrada y salida se encuentran dentro de `application/ports/in` y `application/ports/out`. Las implementaciones externas se organizan en `adapters/in` y `adapters/out`.

- `src/reservas/adapters/in/http/reservationRoutes.ts` recibe solicitudes mediante Express.
- `src/reservas/application/use-cases/ReservarUseCase.ts` coordina el caso de uso mediante los puertos.
- `src/reservas/application/ports` contiene los contratos.
- `src/reservas/adapters` contiene las implementaciones de almacenamiento.
- `src/bootstrap/componer.ts` conecta las implementaciones.

## Editar las vistas

Los archivos `.dot` son las fuentes editables de Graphviz. Modifica la vista correspondiente y, con Graphviz disponible en PATH, ejecuta desde esta carpeta

```powershell
.\generar-vistas.ps1
```

El script regenera SVG y PNG a partir de las fuentes. También puedes exportar una sola vista

```powershell
dot -Tsvg 03-componentes.dot -o 03-componentes.svg
```
