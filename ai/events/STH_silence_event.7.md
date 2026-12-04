# Where Silence Has Lease

- **Type:** Event
- **ID:** `STH_silence_event.7`
- **Listed in:** [Events > STH_silence_event](https://www.stnewhorizons.org/ai/events/groups/sth-silence-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silence_event` (faction: generic, category: anomaly, 25 events)
- **Title:** Where Silence Has Lease (text key `STH_silence_event.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_samaritanSnare1` ([image](https://www.stnewhorizons.org/pictures/samaritanSnare1.webp))
- **Source file:** `STH_anomaly_silence.txt`

## Description

After nearly half an hour sensors detect something, an enemy warship on an attack vector!

Already at Red Alert, the \[Root.Fleet.GetName\] is well prepared. As the enemy ship enters weapons range it begins firing on the \[Root.Fleet.GetName\].

After the first volley of shots, the shields are only down to 94%. They don't seem to be a threat.

## Options (3)

1. Return fire, disable that vessel.
2. Return fire, maximum yield.
3. Try to open a hailing frequency.

## Option 1 of 3: Return fire, disable that vessel.

Button text key: `STH_silence_event.7.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.9](https://www.stnewhorizons.org/ai/events/STH_silence_event.9.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.9.md) (`STH_silence_event.9`)

## Option 2 of 3: Return fire, maximum yield.

Button text key: `STH_silence_event.7.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.10](https://www.stnewhorizons.org/ai/events/STH_silence_event.10.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.10.md) (`STH_silence_event.10`)

## Option 3 of 3: Try to open a hailing frequency.

Button text key: `STH_silence_event.7.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.8](https://www.stnewhorizons.org/ai/events/STH_silence_event.8.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.8.md) (`STH_silence_event.8`)

## Triggered By (2)

Events that fire this event:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`) - via option 2 "Shields up, red alert!"
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.6.md) (`STH_silence_event.6`) - via option 1 "Shield up, red alert!"

## Triggers (3)

Events this event fires:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.8.md) (`STH_silence_event.8`) - from option 3
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.9.md) (`STH_silence_event.9`) - from option 1
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.10.md) (`STH_silence_event.10`) - from option 2

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`)
- depth 1: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`)
- depth 2: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`)
- depth 3: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.7.md) (`STH_silence_event.7`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
