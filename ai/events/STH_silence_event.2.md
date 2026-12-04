# Where Silence Has Lease

- **Type:** Event
- **ID:** `STH_silence_event.2`
- **Listed in:** [Events > STH_silence_event](https://www.stnewhorizons.org/ai/events/groups/sth-silence-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_silence_event&selectedEvent=STH_silence_event.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_silence_event` (faction: generic, category: anomaly, 25 events)
- **Title:** Where Silence Has Lease (text key `STH_silence_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_blackHole` ([image](https://www.stnewhorizons.org/pictures/blackHole.webp))
- **Source file:** `STH_anomaly_silence.txt`

## Description

Despite being within its design parameters, the probe's telemetry continued only until the point it crossed the threshold of the event horizon, detecting nothing out of the ordinary as it did so.

A sense of unease is felt across the bridge officers of the \[Root.Fleet.GetName\]. Nervously, a junior officer tells of the legend of a huge creature which devours ships in this region of space.

## Options (3)

1. Take the ship in closer to the event horizon.
2. Raise shields, let's not take any risks.
3. Continue to study from afar.

## Option 1 of 3: Take the ship in closer to the event horizon.

Button text key: `STH_silence_event.2.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.4](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`)

## Option 2 of 3: Raise shields, let's not take any risks.

Button text key: `STH_silence_event.2.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_silence_event.3](https://www.stnewhorizons.org/ai/events/STH_silence_event.3.md)

### Triggers events

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.3.md) (`STH_silence_event.3`)

## Option 3 of 3: Continue to study from afar.

Button text key: `STH_silence_event.2.c`

### Effects

- **Enable special project:**
  - Name: Observe Void
  - Location: FROM

## Triggered By (1)

Events that fire this event:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`) - via option 1 "Launch a class IV probe."

## Triggers (2)

Events this event fires:

- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.3.md) (`STH_silence_event.3`) - from option 2
- [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.4.md) (`STH_silence_event.4`) - from option 1

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.1.md) (`STH_silence_event.1`)
- depth 1: [Where Silence Has Lease](https://www.stnewhorizons.org/ai/events/STH_silence_event.2.md) (`STH_silence_event.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
