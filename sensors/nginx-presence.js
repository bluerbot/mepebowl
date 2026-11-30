'use strict';

const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
];

function parseTimestamp(value) {
  const m = value.match(
    /^(\d{2})\/([A-Za-z]{3})\/(\d{4}):(\d{2}):(\d{2}):(\d{2}) ([+-])(\d{2})(\d{2})$/
  );

  if (!m) return null;

  const month = months.indexOf(m[2]);
  if (month < 0) return null;

  const local = Date.UTC(
    Number(m[3]), month, Number(m[1]),
    Number(m[4]), Number(m[5]), Number(m[6])
  );

  const offset =
    (Number(m[8]) * 60 + Number(m[9])) *
    (m[7] === '+' ? 1 : -1);

  return new Date(local - offset * 60000).toISOString();
}

function classifyVisitor(agent, referrer) {
  if (/bot|crawler|spider|censys|palo alto networks|scanner|headless|curl|wget/i.test(agent)) {
    return 'bot';
  }

  if (/^https?:\/\/\d+\.\d+\.\d+\.\d+(?=[:/]|$)/i.test(referrer)) {
    return 'unknown';
  }

  if (/Mozilla\/5\.0/i.test(agent) &&
      /Chrome\/|Firefox\/|Safari\//i.test(agent)) {
    return 'user';
  }

  return 'unknown';
}

function detect(line, sensor) {
  const m = line.match(
    /^\S+ \S+ \S+ \[([^\]]+)\] "([A-Z]+) ([^\s"]+) HTTP\/[^"]+" (\d{3}) \S+ "([^"]*)" "([^"]*)"$/
  );

  if (!m) return null;

  const config = sensor.manifestation;
  const route = m[3].split('?')[0];
  const status = Number(m[4]);

  if (m[2] !== config.method) return null;
  if (route !== config.route) return null;
  if (!config.acceptedStatuses.includes(status)) return null;

  const timestamp = parseTimestamp(m[1]);
  if (!timestamp) return null;

  return {
    place: sensor.place,
    sensor: sensor.id,
    chirpChip: sensor.chirpChip,
    timestamp,
    visitor: classifyVisitor(m[6], m[5]),
    environment: config.environment || 'unknown',
    confidence: 'inferred',
    evidence: {
      source: config.source,
      method: m[2],
      route,
      status
    }
  };
}

module.exports = { detect };
