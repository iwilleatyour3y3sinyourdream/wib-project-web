import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8');
test('game route has playable controls and local-only score language', () => {
  const source = read('components/game/star-catcher.tsx');
  for (const label of ['Mulai', 'Coba lagi', 'GAME OVER', 'score']) assert.match(source, new RegExp(label, 'i'));
  assert.match(source, /Audio|audio|beep|oscillator/i);
  assert.match(source, /game-stage|game-over-overlay|position: absolute/);
  assert.match(source, /Coba lagi/);
  assert.match(source, /lose|gameOverSound|frequency.*220|Audio/);
  assert.doesNotMatch(source, /Rekor perangkat|riwayat skor lokal/);
  assert.doesNotMatch(source, /leaderboard global|peringkat nasional/i);
});
test('local score storage is namespaced', () => {
  const source = read('lib/game/local-score.js');
  assert.match(source, /wib_local_scores/);
  assert.match(source, /saveLocalScore/);
  assert.match(source, /readLocalScores/);
});
