// redact.test.js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { redact} = require('./redact');

test('sostituisce il valore al path indicato', () => {
  assert.deepEqual(redact({ a: { b: 1 } }, 'a.b'), { a: { b: 'REDACTED' } });
});

test('ignora path inesistenti', () => {
  assert.deepEqual(redact({ a: 1 }, 'x.y'), { a: 1 });
});

test('usa il valore custom', () => {
  assert.deepEqual(redact({ a: 1 }, 'a', '***'), { a: '***' });
});

test('CLI: legge da stdin e scrive su stdout', () => {
  const r = spawnSync('node', ['redact.js', 'a', '***'], { input: '{"a":1}', encoding: 'utf8' });
  assert.deepEqual(JSON.parse(r.stdout), { a: '***' });
});