import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (file) => fs.readFileSync(new URL(file, root), 'utf8');

test('shared shell defines the required navigation destinations', () => {
  const source = read('components/site-nav/site-nav.tsx');
  for (const href of ['/', '/dokumentasi', '/sosial', '/coratcoret', '/game', '/akun']) {
    assert.match(source, new RegExp(`['"]${href.replace('/', '\\/')}['"]`));
  }
});

test('layout includes shared styles and accessible page landmarks', () => {
  const layout = read('app/layout.tsx');
  assert.match(layout, /globals\.css/);
  assert.match(layout, /SiteNav/);
  assert.match(layout, /<main/);
  assert.match(layout, /<footer/);
});

test('design tokens include reduced motion behavior', () => {
  const styles = read('app/globals.css');
  assert.match(styles, /prefers-reduced-motion/);
  assert.match(styles, /:focus-visible/);
});
