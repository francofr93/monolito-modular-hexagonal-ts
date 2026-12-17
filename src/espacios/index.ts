import { crearServicioEspacios } from './application/use-cases/ServicioEspaciosUseCase.js';
import { crearEspaciosEnMemoria } from './adapters/out/memory/InMemoryRepository.js';
export type { ApiEspacios } from './application/ports/in/EspaciosPort.js';
import type { ApiEspacios } from './application/ports/in/EspaciosPort.js';

export function crearApiEspacios(): ApiEspacios {
  return crearServicioEspacios(crearEspaciosEnMemoria());
}
