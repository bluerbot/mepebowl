# Hydration 005 — Presence Sensors: Builder

Date: 2026-11-30
Realm: Lane22 Bowling Alley Builder Ecology
Envelope: work2/envelopes/presence-sensors
State: Hosted manifestation accepted
Baseline: 49039a1
Accepted implementation: 76cb8a9

## 1. Encounter Intent

Provision initial sensory machinery at a declared Place
within Lane22eco.

Establish a shared ChirpStream and provide its first
presentation surface through the existing Work Monitor.

Preserve independence between sensory acquisition,
expression, stream reconstruction and presentation.

Do not introduce an Observer role.

Do not modify Live or Staging deployments.

## 2. Builder Places Traversed

- Maclocal Work2
- GitHub Mepebowl Repository
- worldsphere0
- Droplet Work Place
- Work Monitor
- Closure administration station

The assembly was fabricated and exercised at Maclocal,
published to GitHub, acquired intact at Droplet Work,
and activated against actual operating evidence.

No modification to the sensory implementation was
required during hosted activation.

## 3. Work Accumulation

The accepted implementation contains:

- 30 changed files
- 1217 insertions
- 8 commits relative to baseline 49039a1,
  including the acquired Place declaration commit
  and its integration merge.

This accumulation precedes the closure hydration set.

### Commit Milestones

9f71f19
Elevate initial Place declarations across world
and builder realms.

4400b42
Acquire initial Place declarations for PresenceSensor
envelope.

536bb9b
Install FrontDoor PresenceSensor and ChirpChip
declarations.

5bef91c
Activate FrontDoor sensory devices and preserve
actionable activation.

9e47dd5
Manifest ChirpStream and preserve actionable
activation.

e993d3c
Preserve actionable filesystem sensory activation.

c49ed77
Couple ChirpStream to Work Monitor and preserve
actionable activation.

76cb8a9
Preserve actionable hosted sensory acquisition.

## 4. Manifested Machinery

### Place Declarations

places/Place.schema.json

Distributed place__*.json declarations establish
situated Places across the World and Builder realms.

The FrontDoor declaration now includes a hasSensor
relationship to its PresenceSensor.

### Sensory Devices

sensors/PresenceSensor.schema.json
sensors/nginx-presence.js

r15/sensor__frontdoor_presence.json

The initial sensor acquires evidence from Nginx
access records matching:

- Method: GET
- Route: /r15/
- Accepted HTTP statuses: 200, 304

Visitor classification is inferred and may be:

- user
- bot
- unknown

Environment attribution remains unknown because
the sensory source is shared across environments.

### ChirpChip

chirps/ChirpChip.schema.json
chirps/Chirp.schema.json
chirps/emit.js

r15/chirpchip__frontdoor_presence.json

The ChirpChip expresses detected occurrences in
the vocabulary of the ecology.

Current expressions:

- A likely user has arrived at FrontDoor.
- A likely bot has visited FrontDoor.
- Arrival activity detected at FrontDoor.

### ChirpStream

chirps/stream.js

Provides bounded reconstruction of chirps from
sensory evidence.

Current acquisition behavior:

- Reads up to 256 KiB of the active log.
- Excludes incomplete trailing records.
- Discards a potentially partial leading record
  when reading from a nonzero file offset.
- Reconstructs stable chirp identities.
- Returns recent chirps in reverse record order.

ChirpStream is not currently a persistent ledger,
continuous event acquisition service or subscription
mechanism.

### Work Monitor Coupling

monitor/server.js

Introduces:

- Authenticated GET /chirps endpoint.
- ChirpStream presentation panel.
- Presentation refresh through the existing
  15-second dashboard cadence.
- Retrieval of up to ten recent chirps.

Existing Monitor affordances remain available.

## 5. Instrumentation Landscape

Three instrumentation stations were established.

### FrontDoor Station

r15/instrumentation/

activation__frontdoor_presence.js

Exercises situated sensory detection and expression
against simulated evidence.

### ChirpStream Station

chirps/instrumentation/

activation__chirpstream.js

Exercises evidence reconstruction, filtering and
stable identity.

activation__chirpstream_filesystem.js

Exercises filesystem acquisition, bounded retrieval,
incomplete record handling and temporary source
cleanup.

### Work Monitor Station

monitor/instrumentation/

activation__chirpstream_presentation.js

Exercises browser script syntax and presentation
coupling through static machinery inspection.

activation__hosted_chirpstream.js

Exercises actual sensory acquisition under the
hosted Monitor service identity.

All five Actionable Activations passed at the
Droplet Work Place.

The first four can be exercised without actual
production sensory evidence.

The fifth requires the hosted sensory source
and appropriate read permissions.

## 6. Hosted Service State

Host: worldsphere0

Work directory:
/var/www/worldsphere/work

Service:
mepe-monitor-work.service

Service identity:
mepe-monitor:mepe-monitor

Working directory:
/var/www/worldsphere/work/monitor

Runtime:
/usr/bin/node

Service binding:
127.0.0.1:3302

Sensory source:
/var/log/nginx/access.log

Read access verified under the mepe-monitor
service identity.

Private presentation portal:
https://worldsphere0.taile2b676.ts.net/work-monitor/

Existing Tailscale configuration retained.

The Work Monitor service was restarted at
2026-11-30T18:02:25Z.

Unauthenticated GET /chirps returned HTTP 401.

Authenticated mobile presentation was verified
through the private Tailscale portal.

The service remained active during final wind-down.

No Live or Staging deployment was modified.

## 7. Hosted Activation Evidence

Ten actual chirps were acquired during the initial
hosted sensory activation.

Time range:
2026-11-30T15:51:47Z
through
2026-11-30T17:40:24Z

Classification:

- 1 likely user arrival
- 1 likely bot visit
- 8 unclassified arrival occurrences

These are reconstructed occurrences, not counts
of unique visitors.

Monitor health-check HEAD requests were visible
in raw traffic but excluded by the FrontDoor
sensor's GET requirement.

The mobile Monitor presented the reconstructed
chirps alongside its existing affordances.

## 8. Builder Assessment

Accepted:

- Place-coupled sensory declarations
- Independent sensory acquisition
- Independent expression machinery
- Stable bounded stream reconstruction
- Transportable instrumentation
- Actual hosted acquisition
- Authenticated presentation
- Existing Monitor continuity

Deferred:

- Environment-specific sensory provenance
- Log rotation coverage
- Continuous acquisition
- Persistent occurrence identity and ledger
- More robust visitor classification
- Mobile horizontal overflow
- Presentation density and panel height

The current deterministic chirp identity may
collapse identical source records to the same
identity. It is not a unique occurrence ledger.

The existing public-site status label refers
to a Work endpoint health check, not an
independent Live availability assessment.

The Observer role remains intentionally
unprovisioned.

## 9. Reacquisition

Acquire the accepted envelope or its reconciled
Dev2 state.

Establish the appropriate Builder Place.

Exercise the instrumentation station associated
with the intended service encounter.

Do not restart unrelated services.

Do not assume simulated activation establishes
actual hosted serviceability.

## 10. Closure State

Hosted implementation accepted at 76cb8a9.

Hosted activation residue published to GitHub.

Working tree clean before closure administration.

Dev2 reconciliation and envelope seal remain
pending at the creation of this hydration.

