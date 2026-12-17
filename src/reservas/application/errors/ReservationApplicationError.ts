import { ErrorReserva } from '../../domain/reserva.js';

export class ReservationApplicationError extends ErrorReserva {
  constructor(codigo: 'USUARIO_NO_ACTIVO' | 'SALA_NO_DISPONIBLE' | 'SOLAPAMIENTO', mensaje: string) {
    super(codigo, mensaje);
    this.name = 'ReservationApplicationError';
  }
}
