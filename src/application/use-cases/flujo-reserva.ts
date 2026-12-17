import type { Reserva, Reservar, SolicitudReserva } from '../../reservas/index.js';

export type ReservaConConfirmacion = Reserva & { confirmacion: 'registrada' | 'no_registrada' };

export function crearFlujoReserva(dependencias: {
  reservar: Reservar;
  registrarConfirmacion: (reserva: Reserva) => Promise<unknown>;
}) {
  return async (solicitud: SolicitudReserva): Promise<ReservaConConfirmacion> => {
    const reserva = await dependencias.reservar(solicitud);
    try {
      await dependencias.registrarConfirmacion(reserva);
      return { ...reserva, confirmacion: 'registrada' };
    } catch {
      return { ...reserva, confirmacion: 'no_registrada' };
    }
  };
}
