import { randomUUID } from 'node:crypto';
import { Router, type Express } from 'express';
import { crearApiEspacios } from '../espacios/index.js';
import { crearApiUsuarios } from '../usuarios/index.js';
import { crearApiNotificaciones } from '../notificaciones/index.js';
import { crearFlujoReserva } from '../application/use-cases/flujo-reserva.js';
import { crearRouterConsultas } from '../adapters/in/http/consultas.js';
import { crearAppHttp } from './http-app.js';
import {
  adaptarEspacios, crearHttpReservas, crearReservar, crearReservasEnArchivo, crearReservasEnMemoria
} from '../reservas/index.js';

export function componer({ modo = 'memoria', ruta = 'data/reservas.json' }: {
  modo?: string; ruta?: string;
} = {}): Express {
  if (!['memoria', 'archivo'].includes(modo)) throw new Error('Modo inválido. Usa memoria o archivo.');
  const reservas = modo === 'archivo' ? crearReservasEnArchivo(ruta) : crearReservasEnMemoria();
  const espacios = crearApiEspacios();
  const usuarios = crearApiUsuarios();
  const notificaciones = crearApiNotificaciones();
  const reservar = crearReservar({ reservas, consultarSalas: adaptarEspacios(espacios), consultarUsuarios: usuarios, generarId: randomUUID });
  const flujo = crearFlujoReserva({ reservar, registrarConfirmacion: notificaciones.registrarConfirmacion });
  const rutas = Router();
  rutas.use('/reservas', crearHttpReservas(flujo));
  rutas.use(crearRouterConsultas({
    '/salas': () => espacios.listar(),
    '/usuarios': () => usuarios.listar(),
    '/notificaciones': () => notificaciones.listar()
  }));
  return crearAppHttp(rutas);
}
