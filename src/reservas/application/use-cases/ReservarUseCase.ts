import { crearReserva } from '../../domain/reserva.js';
import { ReservationApplicationError } from '../errors/ReservationApplicationError.js';
import type { Reservar } from '../ports/in/ReservarPort.js';
import type { Reservas } from '../ports/out/ReservationRepositoryPort.js';
import type { ConsultaSalas } from '../ports/out/ConsultaSalasPort.js';
import type { ConsultaUsuarios } from '../ports/out/ConsultaUsuariosPort.js';

export interface DependenciasReserva {
  reservas: Reservas;
  consultarSalas: ConsultaSalas;
  consultarUsuarios: ConsultaUsuarios;
  generarId: () => string;
}

export function crearReservar({ reservas, consultarSalas, consultarUsuarios, generarId }: DependenciasReserva): Reservar {
  return async solicitud => {
    const reserva = crearReserva({ ...solicitud, id: generarId() });
    if (!await consultarUsuarios.estaActivo(reserva.usuarioId)) {
      throw new ReservationApplicationError('USUARIO_NO_ACTIVO', 'El usuario no existe o está inactivo.');
    }
    if (!await consultarSalas.estaHabilitada(reserva.salaId)) {
      throw new ReservationApplicationError('SALA_NO_DISPONIBLE', 'La sala no está habilitada o no existe.');
    }
    if (!await reservas.insertarSiLibre(reserva)) {
      throw new ReservationApplicationError('SOLAPAMIENTO', 'La sala ya está reservada para ese horario.');
    }
    return reserva;
  };
}
