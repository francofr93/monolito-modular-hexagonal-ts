import type { ConsultaSalas } from '../../../application/ports/out/ConsultaSalasPort.js';

export function adaptarEspacios(api: { estaHabilitada(codigo: string): boolean }): ConsultaSalas {
  return {
    async estaHabilitada(salaId) {
      return api.estaHabilitada(salaId);
    }
  };
}
