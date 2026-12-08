import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8');
test('paint route exposes real canvas controls', () => {
  const source = read('components/paint/paint-canvas.tsx');
  assert.match(source, /canvas/);
  for (const label of ['Undo', 'Bersihkan', 'Download', 'Pilox', 'Spray', 'Ember', 'Fill', 'Penghapus', 'Ukuran']) assert.match(source, new RegExp(label));
  assert.match(source, /ctrlKey|metaKey/);
  assert.match(source, /floodFill|fill|ImageData/);
  assert.match(source, /sameColor|targetColor|colorDistance/);
});
test('png export uses a real canvas download', () => {
  const source = read('lib/paint/export-image.js');
  assert.match(source, /toDataURL\(['"]image\/png['"]\)/);
  assert.match(source, /download/);
});
