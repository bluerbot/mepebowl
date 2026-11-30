'use strict';

// Actionable Activation
// Manifold: ChirpStream
// Encounter: Exercise filesystem sensory acquisition
// Residue: Verified inline activation, 2026-11-30
// Provisioning: Temporary sensory source, removed on exit
// No network access or hosted state changes.

const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

const { recent } = require('../stream');

async function activate() {
  const dir = await fs.mkdtemp(
    path.join(os.tmpdir(), 'chirpstream-')
  );

  const log = path.join(dir, 'access.log');

  try {
    const lines = [
      '192.0.2.1 - - [30/Nov/2026:17:12:00 +0000] "GET /r15/ HTTP/1.1" 200 2401 "-" "Mozilla/5.0 Chrome/138.0 Safari/537.36"',
      '192.0.2.2 - - [30/Nov/2026:17:12:04 +0000] "GET /r15/ HTTP/1.1" 200 2401 "-" "Googlebot/2.1"',
      '192.0.2.3 - - [30/Nov/2026:17:12:08 +0000] "GET /r15/ HTTP/1.1" 200 2401 "https://192.0.2.4/" "Mozilla/5.0 Chrome/108.0 Safari/537.36"'
    ];

    await fs.writeFile(
      log,
      lines.join('\n') + '\n'
    );

    const first = await recent(log);
    const second = await recent(log);

    assert.equal(first.length, 3);
    assert.deepEqual(first, second);

    assert.deepEqual(
      first.map(c => c.visitor),
      ['unknown', 'bot', 'user']
    );

    console.log('Actionable Activation');
    console.log('Manifold: ChirpStream');
    console.log('Mode: temporary sensory source');
    console.log('');

    for (const chirp of first) {
      console.log(
        chirp.timestamp + ' | ' + chirp.expression
      );
    }

    const limited = await recent(log, 2);
    assert.equal(limited.length, 2);

    console.log('');
    console.log('Bounded retrieval verified.');

    await fs.appendFile(log, lines[0]);

    const partial = await recent(log);
    assert.deepEqual(partial, first);

    console.log('Incomplete record handling verified.');
    console.log('Stable reconstruction verified.');
    console.log('Filesystem activation passed.');

  } finally {
    await fs.rm(dir, {
      recursive: true,
      force: true
    });

    console.log('Temporary sensory source removed.');
  }
}

activate().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
