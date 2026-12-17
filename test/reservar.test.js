import assert from 'node:assert/strict';
import test from 'node:test';
import { crearReservar } from '../dist/reservas/application/use-cases/ReservarUseCase.js';
import { crearReservasEnMemoria } from '../dist/reservas/adapters/out/memory/InMemoryReservationRepository.js';

const solicitud = { usuarioId: 'U-001', salaId: 'A-101', desde: '2027-03-10T09:00:00Z', hasta: '2027-03-10T10:00:00Z' };

test('el núcleo reserva y rechaza el cruce con el adaptador en memoria', async () => {
  const reservar = crearReservar({ reservas: crearReservasEnMemoria(),
    consultarUsuarios: { estaActivo: async () => true },
    consultarSalas: { estaHabilitada: async () => true },
    generarId: () => 'r1' });
  assert.equal((await reservar(solicitud)).id, 'r1');
  await assert.rejects(reservar(solicitud), { codigo: 'SOLAPAMIENTO' });
});

test('consulta el puerto de salas y evita guardar cuando no está habilitada', async () => {
  const reservar = crearReservar({
    reservas: { insertarSiLibre: async () => assert.fail('No debe intentar guardar') },
    consultarUsuarios: { estaActivo: async () => true },
    consultarSalas: { estaHabilitada: async () => false },
    generarId: () => 'r1'
  });
  await assert.rejects(reservar(solicitud), { codigo: 'SALA_NO_DISPONIBLE' });
});
