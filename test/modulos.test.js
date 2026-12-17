import assert from 'node:assert/strict';
import test from 'node:test';
import { crearApiUsuarios } from '../dist/usuarios/index.js';
import { crearApiNotificaciones } from '../dist/notificaciones/index.js';
import { crearFlujoReserva } from '../dist/application/use-cases/flujo-reserva.js';
import { crearReservar } from '../dist/reservas/application/use-cases/ReservarUseCase.js';
import { crearReservasEnMemoria } from '../dist/reservas/adapters/out/memory/InMemoryReservationRepository.js';
import { crearApiEspacios } from '../dist/espacios/index.js';
import { adaptarEspacios } from '../dist/reservas/adapters/out/espacios/EspaciosConsultaAdapter.js';

const solicitud = { usuarioId: 'U-001', salaId: 'A-101', desde: '2027-03-10T09:00:00Z', hasta: '2027-03-10T10:00:00Z' };

test('el usuario debe estar activo y solo una reserva exitosa registra confirmación', async () => {
  const notificaciones = crearApiNotificaciones();
  const reservar = crearReservar({
    reservas: crearReservasEnMemoria(), consultarSalas: adaptarEspacios(crearApiEspacios()),
    consultarUsuarios: crearApiUsuarios(), generarId: () => 'r1'
  });
  const flujo = crearFlujoReserva({ reservar, registrarConfirmacion: notificaciones.registrarConfirmacion });
  await assert.rejects(flujo({ ...solicitud, usuarioId: 'U-002' }), { codigo: 'USUARIO_NO_ACTIVO' });
  assert.equal(notificaciones.listar().length, 0);
  assert.equal((await flujo(solicitud)).confirmacion, 'registrada');
  await assert.rejects(flujo(solicitud), { codigo: 'SOLAPAMIENTO' });
  assert.equal(notificaciones.listar().length, 1);
  assert.equal(notificaciones.listar()[0].reservaId, 'r1');
});

test('un fallo al registrar la confirmación no oculta una reserva guardada', async () => {
  const flujo = crearFlujoReserva({
    reservar: async () => ({ id: 'r1' }),
    registrarConfirmacion: async () => { throw new Error('fallo simulado'); }
  });
  assert.deepEqual(await flujo(solicitud), { id: 'r1', confirmacion: 'no_registrada' });
});
