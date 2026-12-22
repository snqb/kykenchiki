import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { generate, dataUri, randomSeed } from 'kykenchiki';

const require = createRequire(import.meta.url);
const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8');
const scripts = Array.from(read('index.html').matchAll(/<script defer src="([^"]+)"/g), m => m[1]);
const browser = { window: {} };
for (const file of scripts) {
  if (file === 'studio.js') break;
  runInNewContext(read(file), browser, { filename: file });
}
const K = browser.window.Kiyiz;

test('named imports and require share the API, not browser globals', () => {
  assert.deepEqual(require('kykenchiki'), { generate, dataUri, randomSeed });
  for (const name of ['window', 'Kiyiz', 'KiyizParts', 'Kykenchiki']) assert.ok(!(name in globalThis));
  assert.match(generate(), /^<svg .*<\/svg>$/s);
});

test('stable seed fixtures for both wardrobes', () => {
  const common = { seed: 'Ысык-Көл', skin: 5, hairColor: 0, hatColor: 0, dye: 0, bg: 0, ink: false };
  const fixtures = [
    { gender: 'female', outfit: 30, face: 12, hair: 6, hat: 6, eyes: 'round' },
    { gender: 'male', outfit: 27, face: 11, hair: 8, hat: 0, ears: 'earbud' },
  ];
  for (const item of fixtures) {
    const expected = K.artwork({ ...K.empty, ...common, ...item });
    assert.equal(generate({ seed: common.seed, gender: item.gender }), expected);
  }
});

test('seeded generation is independent of call order and global randomness', () => {
  const seed = 'Жайлоо 42';
  const svg = generate(seed);
  const random = Math.random;
  const other = randomSeed();
  assert.match(other, /^[a-z]+-[a-z]+-\d{4}$/);
  assert.equal(generate(other), generate({ seed: other }));
  assert.notEqual(generate('Жайлоо 43'), svg);
  assert.equal(generate('  ' + seed + ' '), svg);
  assert.equal(generate(0), generate('0'));
  assert.equal(generate('é'), generate('e\u0301'));
  assert.equal(Math.random, random);
  runInNewContext('Math.random = () => { throw Error("unexpected draw") }', browser);
  assert.equal(browser.window.Kykenchiki.generate(seed), svg);
});

test('offline scripts and npm generate identical valid portraits', () => {
  const outfits = new Set();
  for (let i = 0; i < 512; i++) {
    const seed = 'Күн ' + i;
    const a = K.fromSeed(seed);
    assert.ok(K.valid(a));
    outfits.add(a.outfit);
    const svg = generate(seed);
    assert.equal(svg, generate({ seed, gender: a.gender }));
    assert.equal(svg, K.artwork(a));
    assert.doesNotMatch(svg, /undefined|NaN|Infinity|@\w+|<script|href=/);
  }
  assert.equal(outfits.size, 40);
});

test('SVG size, background, ink and image data URI', () => {
  const options = { seed: 'Sam', size: 96, background: '#1d3bA7' };
  const svg = generate(options);
  assert.match(svg, /<title>Kykenchiki<\/title>/);
  assert.match(svg, /width="96" height="96" viewBox="0 0 512 512"/);
  assert.match(svg, /<rect width="512" height="512" fill="#1d3bA7"\/>/);
  assert.equal(dataUri(options), 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
  const ink = generate({ ...options, background: 'transparent', ink: true });
  assert.doesNotMatch(ink, /<rect width="512" height="512"/);
  assert.deepEqual(new Set(ink.match(/#[a-f0-9]+/gi)), new Set(['#000', '#fff']));
});

test('input stays out of markup and invalid options fail clearly', () => {
  const seed = '"><script>alert(1)</script>';
  assert.ok(!generate(seed).includes(seed));
  for (const bad of [null, [], true, '', '  ', Infinity, NaN, { seed: null }, { seed: {} },
    { gender: 'other' }, { gender: 'constructor' }, { ink: 1 }, { background: 'red' },
    { background: '#fff" onload="bad' }, { size: 0 }, { size: 1.2 }, { size: 8193 }]) {
    assert.throws(() => generate(bad), /seed|options|gender|ink|background|size/i);
  }
});
