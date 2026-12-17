import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { seSolapan, type Reserva } from '../../../domain/reserva.js';
import type { Reservas } from '../../../application/ports/out/ReservationRepositoryPort.js';

export function crearReservasEnArchivo(ruta: string): Reservas {
  return {
    async insertarSiLibre(reserva) {
      let registros: Reserva[];
      try {
        registros = JSON.parse(readFileSync(ruta, 'utf8')) as Reserva[];
        if (!Array.isArray(registros)) throw new Error('El archivo de reservas debe contener una lista.');
      } catch (error: unknown) {
        if (!(error instanceof Error) || !('code' in error) || error.code !== 'ENOENT') throw error;
        registros = [];
      }
      if (registros.some(guardada => seSolapan(guardada, reserva))) return false;
      mkdirSync(dirname(ruta), { recursive: true });
      const temporal = ruta + '.tmp';
      writeFileSync(temporal, JSON.stringify([...registros, reserva], null, 2) + '\n', 'utf8');
      renameSync(temporal, ruta);
      return true;
    }
  };
}
