# Crystal Codex

- **Type:** Event
- **ID:** `anomaly.3010`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3010](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3010)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Crystal Codex (text key `anomaly.3010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

The mineral cluster is a holographic record, multi-sided, many-edged, and translucent. It remains secure in the \[Root.GetName\]'s tractor beam, but our experts will need some time to decode its contents.

A Special Project has been issued to expedite this process.

## Options (2)

1. Nothing good would come of it.
2. Very well.

## Option 1 of 2: Nothing good would come of it.

Button text key: `anomaly.3010.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 6`
    - `min = 40`
    - `max = 100`

## Option 2 of 2: Very well.

Button text key: `anomaly.3010.b`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Crystal Codex
    - Location: This
    - Owner: Root.Owner
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from option 2

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Crystal Codex](https://www.stnewhorizons.org/ai/events/anomaly.3010.md) (`anomaly.3010`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
