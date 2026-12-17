import type { Usuario } from '../../../domain/usuarios.js';
import type { RepositorioUsuarios } from '../../../application/ports/out/UsuariosRepositoryPort.js';

export function crearUsuariosEnMemoria(): RepositorioUsuarios {
  const usuarios: Usuario[] = [
    { id: 'U-001', nombre: 'Ana Pérez', activo: true },
    { id: 'U-002', nombre: 'Luis Mora', activo: false }
  ];
  return { listar: () => usuarios.map(usuario => ({ ...usuario })) };
}
