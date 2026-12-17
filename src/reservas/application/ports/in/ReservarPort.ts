import type { Reserva } from '../../../domain/reserva.js';

export interface SolicitudReserva {
  usuarioId: string;
  salaId: string;
  desde: string;
  hasta: string;
}

export type Reservar = (solicitud: SolicitudReserva) => Promise<Reserva>;
