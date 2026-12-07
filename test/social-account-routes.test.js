import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8');
test('social route uses the API feed and all data states', () => {
  const source = read('components/social/post-feed.tsx');
  assert.match(source, /listPosts/);
  for (const state of ['loading', 'empty', 'error', 'ready']) assert.match(source, new RegExp(state));
  assert.doesNotMatch(source, /postingan contoh|dummy|testimonial/i);
});
test('account route exposes three honest modes', () => {
  const source = read('components/account/account-panel.tsx');
  for (const mode of ['signin', 'signup', 'recovery']) assert.match(source, new RegExp(mode));
  assert.match(source, /belum tersedia|belum didukung/i);
  assert.match(read('app/akun/page.tsx'), /Akun/);
});
