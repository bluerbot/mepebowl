'use strict';

// Actionable Activation
// Manifold: ChirpStream
// Encounter: Exercise sensory evidence reconstruction
// Residue: Verified inline activation, 2026-11-30
// Mechanism: Simulated Nginx access-log evidence
// No network access or hosted state changes.

const assert = require('node:assert/strict');
const { reconstruct } = require('../stream');

const lines = [
  '192.0.2.1 - - [30/Nov/2026:17:12:00 +0000] "GET /r15/ HTTP/1.1" 200 2401 "-" "Mozilla/5.0 Chrome/138.0 Safari/537.36"',
  '192.0.2.1 - - [30/Nov/2026:17:12:01 +0000] "GET /r15/main.mjs HTTP/1.1" 200 8000 "-" "Mozilla/5.0 Chrome/138.0"',
  '192.0.2.2 - - [30/Nov/2026:17:12:04 +0000] "GET /r15/ HTTP/1.1" 200 2401 "-" "Googlebot/2.1"',
  '192.0.2.3 - - [30/Nov/2026:17:12:08 +0000] "GET /r15/ HTTP/1.1" 200 2401 "https://192.0.2.4/" "Mozilla/5.0 Chrome/108.0 Safari/537.36"'
];

const first = reconstruct(lines);
const second = reconstruct(lines);

assert.equal(first.length, 3);
assert.deepEqual(first, second);

assert.deepEqual(
  first.map(c => c.visitor),
  ['user', 'bot', 'unknown']
);

console.log('Actionable Activation');
console.log('Manifold: ChirpStream');
console.log('Mode: simulated evidence');
console.log('');
console.log('Evidence records:', lines.length);
console.log('Chirps:', first.length);
console.log('');

for (const chirp of first) {
  console.log(
    chirp.timestamp + ' | ' +
    chirp.expression
  );
}

console.log('');
console.log('Stable reconstruction verified.');
console.log('ChirpStream activation passed.');
