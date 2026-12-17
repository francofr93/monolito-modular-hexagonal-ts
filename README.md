# Reservas de aulas del campus · TypeScript

Versión del monolito modular de semana 9 con Reservas, Espacios, Usuarios y Notificaciones. Usa Node.js 22 o superior, npm y TypeScript con `strict`.

Express implementa el adaptador HTTP de entrada.

## Ejecutar

Desde esta carpeta en PowerShell

```powershell
npm install
npm run typecheck
npm test
npm run demo
npm run dev
```

En desarrollo, `tsx watch` ejecuta TypeScript y recarga el servidor al guardar. Para ejecutar la versión compilada, usa `npm run build` y `npm start -- memoria 3000`.

En otra terminal PowerShell

```powershell
$solicitud = @{
  usuarioId = 'U-001'
  salaId = 'A-101'
  desde = '2027-03-10T09:00:00Z'
  hasta = '2027-03-10T10:00:00Z'
} | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:3000/reservas' -ContentType 'application/json' -Body $solicitud
Invoke-RestMethod -Uri 'http://127.0.0.1:3000/notificaciones'
```

Repite la solicitud para observar el conflicto 409. También están disponibles `GET /salas` y `GET /usuarios`. El usuario U-002 está inactivo y la sala B-202 está deshabilitada.

## Persistencia

Para conservar reservas al reiniciar, detén el servidor y ejecuta

```powershell
npm run dev -- archivo 3000 data/reservas.json
```

Las confirmaciones se registran en memoria. El archivo está diseñado para un solo proceso y los datos son ficticios. La consulta de usuarios carece de autenticación.

## Estructura

Cada módulo expone su API en `src/<modulo>/index.ts`. El caso de uso de Reservas está en `src/reservas/application/use-cases/ReservarUseCase.ts`. Los contratos tipados están en `src/reservas/application/ports`. El ensamblaje está en `src/bootstrap/componer.ts`.

Las pruebas JavaScript de `test` consumen el código compilado. La comprobación de arquitectura analiza también los imports de las fuentes TypeScript.

Consulta también las [vistas C4 de este proyecto](docs/c4/README.md), con fuentes Graphviz y exportaciones SVG y PNG.
