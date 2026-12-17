import { crearServicioNotificaciones } from './application/use-cases/ServicioNotificacionesUseCase.js';
import { crearNotificacionesEnMemoria } from './adapters/out/memory/InMemoryRepository.js';
export type { ApiNotificaciones } from './application/ports/in/NotificacionesPort.js';
import type { ApiNotificaciones } from './application/ports/in/NotificacionesPort.js';

export function crearApiNotificaciones(): ApiNotificaciones {
  return crearServicioNotificaciones(crearNotificacionesEnMemoria());
}
