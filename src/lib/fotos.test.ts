import assert from 'node:assert/strict';
import test from 'node:test';
import { compareFotos, mapFoto, sharedImages } from './fotos.ts';

const row = {
  id: 'abc123',
  collectionId: 'col1',
  foto: 'puesco_x1.jpg',
  titulo: 'Puesco',
  pie: 'Huellas',
  titulo_en: '',
  pie_en: 'Tracks',
  fecha: '',
  created: '2026-12-28 15:00:00.000Z',
};

test('arma la dirección de la miniatura y usa la fecha de subida si no hay fecha', () => {
  const foto = mapFoto(row, 'es', 'https://pb.example/');
  assert.equal(foto.data.imagen, 'https://pb.example/api/files/col1/abc123/puesco_x1.jpg?thumb=1600x0');
  assert.equal(foto.data.fecha.toISOString(), '2026-12-28T15:00:00.000Z');
  assert.equal(foto.data.pie, 'Huellas');
});

test('en inglés usa lo que esté en inglés y cae al español', () => {
  const foto = mapFoto(row, 'en', 'https://pb.example');
  assert.equal(foto.data.titulo, 'Puesco');
  assert.equal(foto.data.pie, 'Tracks');
});

const foto = (id: string, extra: Record<string, unknown>) =>
  mapFoto({ ...row, id, fecha: '2026-09-05 12:00:00.000Z', ...extra }, 'es', 'https://pb.example');
const ids = (list: ReturnType<typeof foto>[]) => list.sort(compareFotos).map((f) => f.id);

test('las fotos con orden van primero; el resto, de la más reciente a la más antigua', () => {
  assert.deepEqual(
    ids([
      foto('marzo', { fecha: '2026-03-23 12:00:00.000Z', orden: 0 }),
      foto('septiembre', { orden: 0 }),
      foto('segunda', { fecha: '2026-01-01 12:00:00.000Z', orden: 2 }),
      foto('primera', { fecha: '2025-01-01 12:00:00.000Z', orden: 1 }),
    ]),
    ['primera', 'segunda', 'septiembre', 'marzo'],
  );
});

test('con la misma fecha respeta el orden en que se subieron', () => {
  assert.deepEqual(
    ids([
      foto('c', { created: '2026-12-29 23:34:05.272Z' }),
      foto('a', { created: '2026-12-29 23:33:39.678Z' }),
      foto('b', { created: '2026-12-29 23:33:51.673Z' }),
    ]),
    ['a', 'b', 'c'],
  );
});

test('una imagen subida en un idioma sirve para los dos', () => {
  const es = { id: 'es1', collectionId: 'eq', translationKey: 'ana', foto: 'ana 1.jpg' };
  const en = { id: 'en1', collectionId: 'eq', translationKey: 'ana', foto: '' };
  const otro = { id: 'es2', collectionId: 'eq', translationKey: 'luis', foto: '' };
  const url = 'https://pb.example/api/files/eq/es1/ana%201.jpg?thumb=480x0';
  assert.deepEqual(sharedImages(en, [es, en, otro], 'foto', 'https://pb.example/', '480x0'), [url]);
  assert.deepEqual(sharedImages(es, [es, en, otro], 'foto', 'https://pb.example', '480x0'), [url]);
  assert.deepEqual(sharedImages(otro, [es, en, otro], 'foto', 'https://pb.example', '480x0'), []);
});

test('varias imágenes en una entrada, en su orden; sin el campo, ninguna', () => {
  const entrada = { id: 'e1', collectionId: 'cu', translationKey: 't', imagenes: ['b.jpg', 'a.jpg'] };
  assert.equal(sharedImages(entrada, [entrada], 'imagenes', 'https://pb.example', '1600x0').length, 2);
  assert.match(sharedImages(entrada, [entrada], 'imagenes', 'https://pb.example', '1600x0')[0], /b\.jpg/);
  assert.deepEqual(sharedImages({ id: 'x', translationKey: 'z' }, [], 'imagenes', 'https://pb.example', '1600x0'), []);
});
