import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const exists = (f) => fs.existsSync(new URL(f, root));
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8');
test('all canonical Next routes exist', () => {
  for (const route of ['app/page.tsx', 'app/dokumentasi/page.tsx', 'app/sosial/page.tsx', 'app/coratcoret/page.tsx', 'app/game/page.tsx', 'app/akun/page.tsx']) assert.equal(exists(route), true, route);
});
test('canonical navigation has no missing destinations', () => {
  const source = read('components/site-nav/site-nav.tsx');
  for (const route of ['/', '/dokumentasi', '/sosial', '/coratcoret', '/game', '/akun']) assert.match(source, new RegExp(route.replace('/', '\\/')));
});
test('new shell does not use desktop-only fixed width', () => assert.doesNotMatch(read('app/globals.css'), /width:\s*1200px|width:\s*1000px/));
