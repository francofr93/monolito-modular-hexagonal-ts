import { Router } from 'express';

export function crearRouterConsultas(consultas: Record<string, () => unknown>): Router {
  const router = Router();
  for (const [ruta, listar] of Object.entries(consultas)) {
    router.get(ruta, (_req, res) => res.json(listar()));
  }
  return router;
}
