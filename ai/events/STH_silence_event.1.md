# Where Silence Has Lease

- **Type:** Event
- **ID:** `STH_silence_event.1`
- **Listed in:** [Events > STH_silence_event](https://www.stnewhorizons.org/ai/events/groups/sth-silence-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silence_event` (faction: generic, category: anomaly, 25 events)
- **Title:** Where Silence Has Lease (text key `STH_silence_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_blackHole` ([image](https://www.stnewhorizons.org/pictures/blackHole.webp))
- **Source file:** `STH_anomaly_silence.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] and the crew of the \[Root.Fleet.GetName\] attempt to scan the black hole, but are unable to get any readings from the ship's scanners.

## Options (1)

1. Launch a class IV probe.

## Option 1 of 1: Launch a class IV probe.

Button text key: `STH_silence_event.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.2](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) after 1 days

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`)

## Triggers (1)

Events this event fires:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`) - from option 1

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`) <- **this event**
- depth 1: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`)
- depth 2: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.3.md) (`STH_silence_event.3`)
- depth 2: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`)
- depth 3: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.5.md) (`STH_silence_event.5`)
- depth 3: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.6.md) (`STH_silence_event.6`)
- depth 3: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md) (`STH_silence_event.7`)
- depth 4: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.8.md) (`STH_silence_event.8`)
- depth 4: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.10.md) (`STH_silence_event.10`)
- depth 4: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.9.md) (`STH_silence_event.9`)
- depth 5: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.11.md) (`STH_silence_event.11`)
- depth 6: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.12.md) (`STH_silence_event.12`)
- depth 6: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.13.md) (`STH_silence_event.13`)
- depth 7: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.14.md) (`STH_silence_event.14`)
- depth 8: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.15.md) (`STH_silence_event.15`)
- depth 8: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.16.md) (`STH_silence_event.16`)
- depth 8: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.17.md) (`STH_silence_event.17`)
- depth 9: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.18.md) (`STH_silence_event.18`)
- depth 9: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.19.md) (`STH_silence_event.19`)
- depth 9: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.20.md) (`STH_silence_event.20`)
- depth 9: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.21.md) (`STH_silence_event.21`)
- depth 9: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.24.md) (`STH_silence_event.24`)
- depth 10: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.22.md) (`STH_silence_event.22`)
- depth 10: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.23.md) (`STH_silence_event.23`)
- depth 3: [Nothing Found](https://www.stnewhorizons.org/ai/events/STH_silence_event.100.md) (`STH_silence_event.100`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
