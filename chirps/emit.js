'use strict';

const crypto = require('node:crypto');

function emit(detection, chip) {
  if (!detection) return null;

  if (detection.chirpChip !== chip.id ||
      detection.sensor !== chip.sensor) {
    throw new Error('PresenceSensor and ChirpChip mismatch');
  }

  const chirp = detection.visitor === 'bot'
    ? 'visit'
    : 'arrival';

  const key = detection.visitor + '.' + chirp;
  const expression = chip.expressions[key];

  if (!expression) return null;

  return {
    id: crypto.randomUUID(),
    ...detection,
    chirp,
    expression
  };
}

module.exports = { emit };
