import { salaHabilitada } from '../../domain/salas.js';
import type { ApiEspacios } from '../ports/in/EspaciosPort.js';
import type { RepositorioEspacios } from '../ports/out/EspaciosRepositoryPort.js';

export function crearServicioEspacios(repositorio: RepositorioEspacios): ApiEspacios {
  return {
    estaHabilitada: codigo => salaHabilitada(repositorio.listar(), codigo),
    listar: () => repositorio.listar()
  };
}
