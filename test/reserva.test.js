import assert from 'node:assert/strict';
import test from 'node:test';
import { crearReserva, seSolapan } from '../dist/reservas/domain/reserva.js';

const base = { id: 'r1', usuarioId: 'U-001', salaId: 'A-101', desde: '2027-03-10T09:00:00Z', hasta: '2027-03-10T10:00:00Z' };

test('rechaza fechas inexistentes e intervalos sin duración', () => {
  assert.throws(() => crearReserva({ ...base, desde: '2027-02-30T09:00:00Z' }), { codigo: 'FECHA_INVALIDA' });
  assert.throws(() => crearReserva({ ...base, hasta: base.desde }), { codigo: 'INTERVALO_INVALIDO' });
});

test('distingue un solapamiento de una reserva consecutiva o en otra sala', () => {
  const primera = crearReserva(base);
  assert.equal(seSolapan(primera, crearReserva({ ...base, id: 'r2' })), true);
  assert.equal(seSolapan(primera, crearReserva({ ...base, desde: base.hasta, hasta: '2027-03-10T11:00:00Z' })), false);
  assert.equal(seSolapan(primera, crearReserva({ ...base, salaId: 'B-202' })), false);
});
