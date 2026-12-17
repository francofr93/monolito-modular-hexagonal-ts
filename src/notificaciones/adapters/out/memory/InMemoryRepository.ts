import type { Confirmacion } from '../../../domain/confirmacion.js';
import type { RepositorioNotificaciones } from '../../../application/ports/out/NotificacionesRepositoryPort.js';

export function crearNotificacionesEnMemoria(): RepositorioNotificaciones {
  const registros: Confirmacion[] = [];
  return {
    async guardar(confirmacion) { registros.push(confirmacion); },
    listar: () => [...registros]
  };
}
