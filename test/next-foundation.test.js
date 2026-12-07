import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (file) => fs.readFileSync(new URL(file, root), 'utf8');

test('Next foundation exposes app scripts and entry files', () => {
  const packageJson = JSON.parse(read('package.json'));
  assert.equal(typeof packageJson.scripts.dev, 'string');
  assert.equal(typeof packageJson.scripts.build, 'string');
  assert.equal(typeof packageJson.scripts.start, 'string');
  assert.equal(fs.existsSync(new URL('app/layout.tsx', root)), true);
  assert.equal(fs.existsSync(new URL('app/page.tsx', root)), true);
  assert.match(read('app/layout.tsx'), /lang=["']id["']/);
});
