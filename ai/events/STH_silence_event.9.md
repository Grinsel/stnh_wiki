# Where Silence Has Lease

- **Type:** Event
- **ID:** `STH_silence_event.9`
- **Listed in:** [Events > STH_silence_event](https://www.stnewhorizons.org/ai/events/groups/sth-silence-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.9](https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silence_event` (faction: generic, category: anomaly, 25 events)
- **Title:** Where Silence Has Lease (text key `STH_silence_event.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_spaceBattle1` ([image](https://www.stnewhorizons.org/pictures/spaceBattle1.webp))
- **Source file:** `STH_anomaly_silence.txt`

## Description

The instant the \[Root.Owner.GetMainEnergyWeapon\] beam hits the enemy ship it detonates in a huge explosion.

The weapons officer remarks that a vessel like that should have been able to withstand many more hits.

## Options (2)

1. Perhaps it was already damaged by something?
2. Something is not right...

## Option 1 of 2: Perhaps it was already damaged by something?

Button text key: `STH_silence_event.9.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.11](https://www.stnewhorizons.org/ai/events/STH_silence_event.11.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.11.md) (`STH_silence_event.11`)

## Option 2 of 2: Something is not right...

Button text key: `STH_silence_event.9.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.11](https://www.stnewhorizons.org/ai/events/STH_silence_event.11.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.11.md) (`STH_silence_event.11`)

## Triggered By (2)

Events that fire this event:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md) (`STH_silence_event.7`) - via option 1 "Return fire, disable that vessel."
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.8.md) (`STH_silence_event.8`) - via option 1 "Return fire, disable that vessel."

## Triggers (1)

Events this event fires:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.11.md) (`STH_silence_event.11`) - from option 1, option 2

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`)
- depth 1: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`)
- depth 2: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`)
- depth 3: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md) (`STH_silence_event.7`)
- depth 4: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.9.md) (`STH_silence_event.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
