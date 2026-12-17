import { seSolapan, type Reserva } from '../../../domain/reserva.js';
import type { Reservas } from '../../../application/ports/out/ReservationRepositoryPort.js';

export function crearReservasEnMemoria(): Reservas {
  const reservas: Reserva[] = [];
  return {
    async insertarSiLibre(reserva) {
      if (reservas.some(guardada => seSolapan(guardada, reserva))) return false;
      reservas.push(reserva);
      return true;
    }
  };
}
