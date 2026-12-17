export interface RepositorioNotificaciones {
  guardar(confirmacion: Confirmacion): Promise<void>;
  listar(): Confirmacion[];
}
import type { Confirmacion } from '../../../domain/confirmacion.js';

