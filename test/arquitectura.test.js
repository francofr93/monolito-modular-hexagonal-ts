import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { posix } from 'node:path';
import test from 'node:test';

const raiz = new URL('../', import.meta.url);
const modulos = new Set(['reservas', 'espacios', 'usuarios', 'notificaciones']);

function fuentes(carpeta = 'src') {
  return readdirSync(new URL(carpeta + '/', raiz), { withFileTypes: true }).flatMap(entry => {
    const ruta = carpeta + '/' + entry.name;
    if (entry.isDirectory()) return fuentes(ruta);
    return entry.name.endsWith('.ts') ? [ruta] : [];
  });
}

function nivel(ruta) {
  const [, modulo, capa] = ruta.split('/');
  return { modulo: modulos.has(modulo) ? modulo : null, capa };
}

function violacion(origen, spec) {
  const desde = nivel(origen);
  const interno = Boolean(desde.modulo) && ['domain', 'application'].includes(desde.capa);
  if (!spec.startsWith('.')) return interno ? 'El núcleo importa infraestructura externa' : null;
  // En NodeNext los imports escritos como .js corresponden a fuentes .ts.
  const destino = posix.normalize(posix.join(posix.dirname(origen), spec)).replace(/\.js$/, '.ts');
  const hacia = nivel(destino);
  if (interno && (hacia.modulo !== desde.modulo || !['domain', 'application'].includes(hacia.capa))) {
    return 'El núcleo sale de su módulo o importa un adaptador';
  }
  if (desde.capa === 'domain' && hacia.capa === 'application') return 'El dominio importa aplicación';
  if (hacia.modulo && hacia.modulo !== desde.modulo && destino !== 'src/' + hacia.modulo + '/index.ts') {
    return 'Una dependencia externa al módulo evita su API pública';
  }
  return null;
}

test('la regla detecta dependencias prohibidas y acepta la API pública', () => {
  assert.ok(violacion('src/reservas/domain/reserva.ts', '../adapters/out/file/FileReservationRepository.js'));
  assert.ok(violacion('src/reservas/application/use-cases/ReservarUseCase.ts', 'node:fs'));
  assert.ok(violacion('src/reservas/adapters/out/espacios/EspaciosConsultaAdapter.ts', '../../../../espacios/domain/salas.js'));
  assert.equal(violacion('src/bootstrap/componer.ts', '../espacios/index.js'), null);
});

test('los imports TypeScript respetan los límites de módulos y del núcleo', () => {
  const hallazgos = [];
  for (const ruta of fuentes()) {
    const texto = readFileSync(new URL(ruta, raiz), 'utf8');
    const imports = texto.matchAll(/^\s*(?:import|export)\s+(?:type\s+)?(?:[^'";]*?\s+from\s+)?['"]([^'"]+)['"]/gm);
    for (const [, spec] of imports) {
      const motivo = violacion(ruta, spec);
      if (motivo) hallazgos.push(ruta + ' → ' + spec + ' (' + motivo + ')');
    }
  }
  assert.deepEqual(hallazgos, []);
});
