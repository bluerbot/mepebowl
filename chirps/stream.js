'use strict';

const fs = require('node:fs/promises');
const crypto = require('node:crypto');

const { detect } = require('../sensors/nginx-presence');
const { emit } = require('./emit');

const sensor = require('../r15/sensor__frontdoor_presence.json');
const chip = require('../r15/chirpchip__frontdoor_presence.json');

const devices = [
  { sensor, chip }
];

function reconstruct(lines, source = 'nginx.access') {
  const chirps = [];

  for (const line of lines) {
    for (const device of devices) {
      const detection = detect(line, device.sensor);
      const chirp = emit(detection, device.chip);

      if (!chirp) continue;

      // Stable identity across repeated reads of the same evidence.
      chirp.id = crypto.createHash('sha256')
        .update(JSON.stringify([
          source,
          device.sensor.id,
          line
        ]))
        .digest('hex');

      chirps.push(chirp);
    }
  }

  return chirps;
}

async function recent(logPath, limit = 20) {
  let file;

  try {
    file = await fs.open(logPath, 'r');

    const stat = await file.stat();
    const length = Math.min(stat.size, 262144);

    if (!length) return [];

    const offset = stat.size - length;
    const buffer = Buffer.alloc(length);

    const { bytesRead } = await file.read(
      buffer, 0, length, offset
    );

    let content = buffer.subarray(0, bytesRead).toString('utf8');

    // Discard potentially incomplete boundary records.
    if (offset > 0) {
      const boundary = content.indexOf('\n');
      if (boundary < 0) return [];
      content = content.slice(boundary + 1);
    }

    const end = content.lastIndexOf('\n');
    if (end < 0) return [];

    const lines = content.slice(0, end).split('\n');

    return reconstruct(lines)
      .slice(-limit)
      .reverse();

  } finally {
    await file?.close();
  }
}

module.exports = { reconstruct, recent };
