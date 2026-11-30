'use strict';

// Actionable Activation
// Place: world.frontdoor
// Encounter: Activate FrontDoor PresenceSensor and ChirpChip
// Residue: Verified inline activation, 2026-11-30
// Mechanism: Simulated Nginx access-log evidence
// No network access or hosted state changes.

const assert = require('node:assert/strict');

const { detect } = require('../../sensors/nginx-presence');
const { emit } = require('../../chirps/emit');

const sensor = require('../sensor__frontdoor_presence.json');
const chip = require('../chirpchip__frontdoor_presence.json');

const samples = [
  {
    expected: 'user',
    line: '192.0.2.1 - - [30/Nov/2026:17:12:00 +0000] "GET /r15/ HTTP/1.1" 200 2401 "-" "Mozilla/5.0 Chrome/138.0 Safari/537.36"'
  },
  {
    expected: 'bot',
    line: '192.0.2.2 - - [30/Nov/2026:17:12:04 +0000] "GET /r15/ HTTP/1.1" 200 2401 "-" "Googlebot/2.1"'
  },
  {
    expected: 'unknown',
    line: '192.0.2.3 - - [30/Nov/2026:17:12:08 +0000] "GET /r15/ HTTP/1.1" 200 2401 "https://192.0.2.4/" "Mozilla/5.0 Chrome/108.0 Safari/537.36"'
  },
  {
    expected: null,
    line: '192.0.2.4 - - [30/Nov/2026:17:12:12 +0000] "GET /robots.txt HTTP/1.1" 200 100 "-" "Googlebot/2.1"'
  },
  {
    expected: null,
    line: '192.0.2.5 - - [30/Nov/2026:17:12:16 +0000] "GET /r15/ HTTP/1.1" 401 188 "-" "Mozilla/5.0 Chrome/138.0"'
  }
];

console.log('Actionable Activation');
console.log('Place: ' + sensor.place);
console.log('Sensor: ' + sensor.name);
console.log('Mode: simulated evidence');
console.log('');

for (const sample of samples) {
  const chirp = emit(detect(sample.line, sensor), chip);

  assert.equal(chirp?.visitor ?? null, sample.expected);

  console.log(chirp
    ? chirp.timestamp + ' | ' + chirp.expression
    : 'No chirp emitted.');
}

console.log('');
console.log('All sensory coupling tests passed.');
