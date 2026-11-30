'use strict';

// Actionable Activation
// Place: builder.monitor.work
// Encounter: Exercise ChirpStream presentation coupling
// Residue: Verified inline activation, 2026-11-30
// Mode: Static presentation machinery inspection
// No network access or hosted state changes.

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const source = fs.readFileSync(
  path.join(__dirname, '../server.js'),
  'utf8'
);

const scripts = [
  ...source.matchAll(/<script>([\s\S]*?)<\/script>/g)
];

assert.equal(scripts.length, 1);

new vm.Script(scripts[0][1]);

assert.ok(
  scripts[0][1].includes("getJSON('./chirps')")
);

assert.ok(
  scripts[0][1].includes('updateChirps(),')
);

console.log('Actionable Activation');
console.log('Place: builder.monitor.work');
console.log('Manifold: ChirpStream presentation');
console.log('Mode: static machinery inspection');
console.log('');
console.log('Browser script syntax verified.');
console.log('ChirpStream acquisition coupling present.');
console.log('Refresh coupling present.');
console.log('Presentation activation passed.');
