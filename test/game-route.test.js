import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8');
test('game route has playable controls and local-only score language', () => {
  const source = read('components/game/star-catcher.tsx');
  for (const label of ['Mulai', 'Ulangi', 'skor lokal']) assert.match(source, new RegExp(label, 'i'));
  assert.doesNotMatch(source, /leaderboard global|peringkat nasional/i);
});
test('local score storage is namespaced', () => {
  const source = read('lib/game/local-score.js');
  assert.match(source, /wib_local_scores/);
  assert.match(source, /saveLocalScore/);
  assert.match(source, /readLocalScores/);
});
