import type { Sala } from '../../../domain/salas.js';
import type { RepositorioEspacios } from '../../../application/ports/out/EspaciosRepositoryPort.js';

export function crearEspaciosEnMemoria(): RepositorioEspacios {
  const catalogo: Sala[] = [
    { codigo: 'A-101', habilitada: true },
    { codigo: 'B-202', habilitada: false }
  ];
  return { listar: () => catalogo.map(sala => ({ ...sala })) };
}
