import assert from 'node:assert/strict';
import test from 'node:test';
import { mapFoto } from './fotos.ts';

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
