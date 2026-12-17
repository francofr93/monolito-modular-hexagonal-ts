export interface ApiNotificaciones {
  registrarConfirmacion(reserva: DatosConfirmacion): Promise<Confirmacion>;
  listar(): Confirmacion[];
}
import type { Confirmacion, DatosConfirmacion } from '../../../domain/confirmacion.js';

