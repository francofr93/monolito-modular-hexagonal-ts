export interface ConsultaSalas {
  estaHabilitada(salaId: string): Promise<boolean>;
}
