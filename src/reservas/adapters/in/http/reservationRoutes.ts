import { Router } from 'express';
import { ErrorReserva, type CodigoErrorReserva } from '../../../domain/reserva.js';
import type { Reservar, SolicitudReserva } from '../../../application/ports/in/ReservarPort.js';

const estados: Partial<Record<CodigoErrorReserva, number>> = {
  SOLAPAMIENTO: 409, SALA_NO_DISPONIBLE: 404, USUARIO_NO_ACTIVO: 403
};

function leerSolicitud(valor: unknown): SolicitudReserva {
  const datos = valor as Record<string, unknown>;
  if (typeof datos.usuarioId !== 'string') throw new ErrorReserva('USUARIO_INVALIDO', 'Indica el código de usuario.');
  if (typeof datos.salaId !== 'string') throw new ErrorReserva('SALA_INVALIDA', 'Indica el código de sala.');
  if (typeof datos.desde !== 'string' || typeof datos.hasta !== 'string') {
    throw new ErrorReserva('FECHA_INVALIDA', 'Indica las fechas UTC.');
  }
  return { usuarioId: datos.usuarioId, salaId: datos.salaId, desde: datos.desde, hasta: datos.hasta };
}

export function crearHttpReservas(reservar: Reservar): Router {
  const router = Router();
  router.post('/', async (req, res, next) => {
    const solicitud: unknown = req.body;
    if (!solicitud || typeof solicitud !== 'object' || Array.isArray(solicitud)) {
      res.status(400).json({ error: 'JSON_INVALIDO' });
      return;
    }
    try {
      res.status(201).json(await reservar(leerSolicitud(solicitud)));
    } catch (error: unknown) {
      if (error instanceof ErrorReserva) {
        res.status(estados[error.codigo] ?? 400).json({ error: error.codigo, mensaje: error.message });
        return;
      }
      next(error);
    }
  });
  return router;
}
