import { randomUUID } from 'node:crypto';
import { crearApiEspacios } from './espacios/index.js';
import { crearApiUsuarios } from './usuarios/index.js';
import { crearApiNotificaciones } from './notificaciones/index.js';
import { crearFlujoReserva } from './application/use-cases/flujo-reserva.js';
import { adaptarEspacios, crearReservar, crearReservasEnMemoria, ErrorReserva, type SolicitudReserva } from './reservas/index.js';

const reservar = crearReservar({
  reservas: crearReservasEnMemoria(),
  consultarSalas: adaptarEspacios(crearApiEspacios()),
  consultarUsuarios: crearApiUsuarios(),
  generarId: randomUUID
});
const notificaciones = crearApiNotificaciones();
const flujo = crearFlujoReserva({ reservar, registrarConfirmacion: notificaciones.registrarConfirmacion });
const solicitud: SolicitudReserva = {
  usuarioId: 'U-001', salaId: 'A-101', desde: '2027-03-10T09:00:00Z', hasta: '2027-03-10T10:00:00Z'
};
console.log('Reserva creada', await flujo(solicitud));
try {
  await flujo(solicitud);
} catch (error: unknown) {
  console.log('Segundo intento', error instanceof ErrorReserva ? error.codigo : error);
}
console.log('Confirmaciones', notificaciones.listar());
