export interface Reservas {
  insertarSiLibre(reserva: Reserva): Promise<boolean>;
}
import type { Reserva } from '../../../domain/reserva.js';

