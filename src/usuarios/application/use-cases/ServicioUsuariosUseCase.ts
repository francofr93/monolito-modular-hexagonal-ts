import { usuarioActivo } from '../../domain/usuarios.js';
import type { ApiUsuarios } from '../ports/in/UsuariosPort.js';
import type { RepositorioUsuarios } from '../ports/out/UsuariosRepositoryPort.js';

export function crearServicioUsuarios(repositorio: RepositorioUsuarios): ApiUsuarios {
  return {
    async estaActivo(codigo) { return usuarioActivo(repositorio.listar(), codigo); },
    listar: () => repositorio.listar()
  };
}
