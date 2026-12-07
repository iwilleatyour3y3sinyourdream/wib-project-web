import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8');
test('paint route exposes real canvas controls', () => {
  const source = read('components/paint/paint-canvas.tsx');
  assert.match(source, /canvas/);
  for (const label of ['Undo', 'Bersihkan', 'Download']) assert.match(source, new RegExp(label));
});
test('png export uses a real canvas download', () => {
  const source = read('lib/paint/export-image.js');
  assert.match(source, /toDataURL\(['"]image\/png['"]\)/);
  assert.match(source, /download/);
});
