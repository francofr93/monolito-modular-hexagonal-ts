export interface ApiUsuarios {
  estaActivo(codigo: string): Promise<boolean>;
  listar(): Usuario[];
}
import type { Usuario } from '../../../domain/usuarios.js';

