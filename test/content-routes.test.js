import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8');
test('home contains the approved welcome message', () => assert.match(read('components/home/welcome-panel.tsx'), /Selamat datang di WIB: Waktu Informatika Bersama/));
test('documentation is an honest empty archive', () => {
  const source = read('components/documentation/activity-archive.tsx');
  assert.match(source, /Belum ada dokumentasi kegiatan/);
  assert.doesNotMatch(source, /10K|99\.9|testimoni/i);
});
