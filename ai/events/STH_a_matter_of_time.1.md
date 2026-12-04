# A Matter of Time

- **Type:** Event
- **ID:** `STH_a_matter_of_time.1`
- **Listed in:** [Events > STH_a_matter_of_time](https://www.stnewhorizons.org/ai/events/groups/sth-a-matter-of-time.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.1](https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_a_matter_of_time` (faction: generic, category: anomaly, 20 events)
- **Title:** A Matter of Time (text key `STH_a_matter_of_time.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_aMatterOfTime1` ([image](https://www.stnewhorizons.org/pictures/aMatterOfTime1.webp))
- **Source file:** `STH_anomaly_a_matter_of_time.txt`

## Description

The source of the chroniton particles appears to be traceable to a small vessel in orbit of \[From.GetName\]. Sensors are unable to penetrate its hull, and it appears to be drifting.

## Options (2)

1. Open hailing frequencies.
2. Ignore the vessel.

## Option 1 of 2: Open hailing frequencies.

Button text key: `STH_a_matter_of_time.1.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_a_matter_of_time.10](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md)

### Triggers events

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md) (`STH_a_matter_of_time.10`)

## Option 2 of 2: Ignore the vessel.

Button text key: `STH_a_matter_of_time.1.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_a_matter_of_time.15](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.15.md)

### Triggers events

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.15.md) (`STH_a_matter_of_time.15`)

## Triggers (2)

Events this event fires:

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md) (`STH_a_matter_of_time.10`) - from option 1
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.15.md) (`STH_a_matter_of_time.15`) - from option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`) <- **this event**
- depth 1: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md) (`STH_a_matter_of_time.10`)
- depth 1: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.15.md) (`STH_a_matter_of_time.15`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.20.md) (`STH_a_matter_of_time.20`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.25.md) (`STH_a_matter_of_time.25`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.30.md) (`STH_a_matter_of_time.30`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.40.md) (`STH_a_matter_of_time.40`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.41.md) (`STH_a_matter_of_time.41`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.50.md) (`STH_a_matter_of_time.50`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.51.md) (`STH_a_matter_of_time.51`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.52.md) (`STH_a_matter_of_time.52`)
- depth 3: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.21.md) (`STH_a_matter_of_time.21`)
- depth 3: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.22.md) (`STH_a_matter_of_time.22`)
- depth 3: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.26.md) (`STH_a_matter_of_time.26`)
- depth 3: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.27.md) (`STH_a_matter_of_time.27`)
- depth 3: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.31.md) (`STH_a_matter_of_time.31`)
- depth 3: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.32.md) (`STH_a_matter_of_time.32`)
- depth 3: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.33.md) (`STH_a_matter_of_time.33`)
- depth 3: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.34.md) (`STH_a_matter_of_time.34`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
