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
test('new shell uses the XP desktop language', () => {
  const shell = read('components/xp-shell/xp-shell.tsx');
  assert.match(shell, /xp-titlebar/);
  assert.match(shell, /xp-taskbar/);
  assert.match(shell, /xp-window-controls/);
  assert.match(read('app/globals.css'), /#0879c9|xp-window/);
});
test('static GitHub Pages deployment is configured for the repository subpath', () => {
  const config = read('next.config.ts');
  assert.match(config, /output:\s*['\"]export['\"]/);
  assert.match(config, /basePath/);
  assert.match(read('.github/workflows/deploy-pages.yml'), /actions\/deploy-pages/);
});

test('legacy HTML fixtures are organized outside the app root', () => {
  for (const file of ['index.html', 'documentation.html', 'social.html', 'login.html']) {
    assert.equal(exists(`legacy/pages/${file}`), true, file);
    assert.equal(exists(file), false, `${file} should not remain in root`);
  }
});
