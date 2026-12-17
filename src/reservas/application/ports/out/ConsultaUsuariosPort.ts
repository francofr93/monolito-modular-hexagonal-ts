export interface ConsultaUsuarios {
  estaActivo(usuarioId: string): Promise<boolean>;
}
