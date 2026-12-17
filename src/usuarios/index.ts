import { crearServicioUsuarios } from './application/use-cases/ServicioUsuariosUseCase.js';
import { crearUsuariosEnMemoria } from './adapters/out/memory/InMemoryRepository.js';
export type { ApiUsuarios } from './application/ports/in/UsuariosPort.js';
import type { ApiUsuarios } from './application/ports/in/UsuariosPort.js';

export function crearApiUsuarios(): ApiUsuarios {
  return crearServicioUsuarios(crearUsuariosEnMemoria());
}
