import assert from 'node:assert';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
const source = process.argv.includes('--source');
const index = readFileSync('index.html', 'utf8');
const text = index.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
assert.equal(text.length, 4319, 'gallery extracted text length changed');
assert.equal(createHash('sha256').update(text).digest('hex'), 'c89feed5962da8ef90ca3e633abce7581d5ef927200da5c4d4c1ae8032318de5', 'gallery text changed');
const css = readFileSync('run-ui.css', 'utf8');
const tokens = JSON.parse(readFileSync('tokens.json', 'utf8'));
assert.ok(css.includes(tokens.colors.primary), 'primary token missing from run-ui.css');
assert.ok(readFileSync('run-ui.js', 'utf8').includes('toggleTheme'), 'run-ui.js API missing');
if (!source) {
  assert.ok(existsSync('dist/run-ui.js') && existsSync('dist/index.d.ts'), 'package build missing');
  const dist = readFileSync('dist/run-ui.js', 'utf8');
  assert.ok(dist.includes('rui-btn') && dist.includes('rui-card'), 'components missing from build');
}
console.log('run-ui content/package tests ok', text.length);
