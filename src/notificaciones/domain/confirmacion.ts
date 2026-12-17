export interface DatosConfirmacion {
  id: string;
  usuarioId: string;
  salaId: string;
}

export interface Confirmacion {
  readonly id: string;
  readonly tipo: 'RESERVA_CONFIRMADA';
  readonly reservaId: string;
  readonly usuarioId: string;
  readonly salaId: string;
}

export function crearConfirmacion(reserva: DatosConfirmacion): Confirmacion {
  return Object.freeze({
    id: 'confirmacion-' + reserva.id,
    tipo: 'RESERVA_CONFIRMADA',
    reservaId: reserva.id,
    usuarioId: reserva.usuarioId,
    salaId: reserva.salaId
  });
}
