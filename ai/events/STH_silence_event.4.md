# Where Silence Has Lease

- **Type:** Event
- **ID:** `STH_silence_event.4`
- **Listed in:** [Events > STH_silence_event](https://www.stnewhorizons.org/ai/events/groups/sth-silence-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silence_event` (faction: generic, category: anomaly, 25 events)
- **Title:** Where Silence Has Lease (text key `STH_silence_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_blackHole` ([image](https://www.stnewhorizons.org/pictures/blackHole.webp))
- **Source file:** `STH_anomaly_silence.txt`

## Description

The ship moves in on impulse thrusters to the event horizon just a few kilometres from where the probe's subspace telemetry disappeared.

Suddenly, the apparent horizon expands rapidly and envelops the \[Root.Fleet.GetName\].

The ship seems to take no damage, but as the crew tries to scan the surrounding area there is nothing to see...

## Options (2)

1. Reverse course.
2. Shields up, red alert!

## Option 1 of 2: Reverse course.

Button text key: `STH_silence_event.4.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.6](https://www.stnewhorizons.org/ai/events/STH_silence_event.6.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.6.md) (`STH_silence_event.6`)

## Option 2 of 2: Shields up, red alert!

Button text key: `STH_silence_event.4.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.7](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md) (`STH_silence_event.7`)

## Triggered By (4)

Events that fire this event:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`) - via option 1 "Take the ship in closer to the event horizon."
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.3.md) (`STH_silence_event.3`) - via option 1 "Take the ship in closer to the event horizon."
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.5.md) (`STH_silence_event.5`) - via option 1 "Take the ship in closer."
- [Nothing Found](https://www.stnewhorizons.org/ai/events/STH_silence_event.100.md) (`STH_silence_event.100`) - via option 2 "Take the \[Root.Fleet.GetName\] closer to the void."

## Triggers (2)

Events this event fires:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.6.md) (`STH_silence_event.6`) - from option 1
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md) (`STH_silence_event.7`) - from option 2

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`)
- depth 1: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`)
- depth 2: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
