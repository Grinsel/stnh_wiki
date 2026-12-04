# Up is Down

- **Type:** Event
- **ID:** `anomaly.295`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.295](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.295)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Up is Down (text key `anomaly.295.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

As the \[Root.GetName\] passed through the asteroid belt on its way to \[From.GetName\], Science Officer \[Root.GetLeaderName\] reported that the ship experienced a number of sudden gravitational shifts. Ever curious, \[Root.GetLeaderName\] dispatched a number of probes to scan the debris field to discern the cause.

It turns out that the culprit is a number of gravity generators of old, alien make. Sputtering on dying energy sources and with their polarities inverted, they occasionally spew reverse-gravity into the void, though not with enough force to cause any serious harm. Not anymore.

Science Officer \[Root.GetLeaderName\] theorizes that the generators once provided artificial gravity for a large asteroid in the belt, but some malfunction eventually tore the rock apart.

## Options (1)

1. A disturbing thought.

## Option 1 of 1: A disturbing thought.

Button text key: `anomaly.295.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

### Triggers events

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from option 1

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Up is Down](https://www.stnewhorizons.org/ai/events/anomaly.295.md) (`anomaly.295`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
