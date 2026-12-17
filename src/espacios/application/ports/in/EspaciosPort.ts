export interface ApiEspacios {
  estaHabilitada(codigo: string): boolean;
  listar(): Sala[];
}
import type { Sala } from '../../../domain/salas.js';

