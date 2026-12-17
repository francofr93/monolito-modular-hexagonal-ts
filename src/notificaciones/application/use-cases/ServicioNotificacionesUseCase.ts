import { crearConfirmacion } from '../../domain/confirmacion.js';
import type { ApiNotificaciones } from '../ports/in/NotificacionesPort.js';
import type { RepositorioNotificaciones } from '../ports/out/NotificacionesRepositoryPort.js';

export function crearServicioNotificaciones(repositorio: RepositorioNotificaciones): ApiNotificaciones {
  return {
    async registrarConfirmacion(reserva) {
      const confirmacion = crearConfirmacion(reserva);
      await repositorio.guardar(confirmacion);
      return confirmacion;
    },
    listar: () => repositorio.listar()
  };
}
