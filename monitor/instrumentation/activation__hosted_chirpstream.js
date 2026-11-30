'use strict';

// Actionable Activation
// Place: builder.monitor.work
// Encounter: Exercise actual sensory source acquisition
// Residue: Verified hosted activation, 2026-11-30
// Provisioning: Droplet Work Place
// Execution identity: mepe-monitor
// Read-only access to actual Nginx sensory evidence.

const assert = require('node:assert/strict');
const { recent } = require('../../chirps/stream');

async function activate() {
  const chirps = await recent(
    '/var/log/nginx/access.log',
    10
  );

  assert.ok(Array.isArray(chirps));
  assert.ok(chirps.length <= 10);

  console.log('Actionable Activation');
  console.log('Place: builder.monitor.work');
  console.log('Mode: actual sensory evidence');
  console.log('Source: Nginx access log');
  console.log('Chirps acquired:', chirps.length);
  console.log('');

  for (const chirp of chirps) {
    assert.equal(chirp.place, 'world.frontdoor');
    assert.equal(chirp.environment, 'unknown');
    assert.ok(chirp.expression);
    assert.ok(chirp.id);

    console.log(
      chirp.timestamp + ' | ' +
      chirp.expression
    );
  }

  console.log('');

  if (chirps.length === 0) {
    console.log('Source readable; no matching evidence in window.');
  } else {
    console.log('Actual sensory expressions verified.');
  }

  console.log('Hosted acquisition activation passed.');
}

activate().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
