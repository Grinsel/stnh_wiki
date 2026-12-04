# Mineral Factorial

- **Type:** Event
- **ID:** `anomaly.260`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.260](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.260)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Mineral Factorial (text key `anomaly.260.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_outpost` ([image](https://www.stnewhorizons.org/pictures/outpost.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The \[Root.GetName\] has found an alien structure on \[From.GetName\]. It seems to be the only one of its kind on the planet - Science Officer \[Root.GetLeaderName\] speculates that all other xenoarchitectural traces may have been moved off-world, with this sole building left behind for reasons unknown.

It is a processing plant working the planet's abundant mineral resources, and preliminary scans by the \[Root.GetName\] indicate that it can be reactivated with relative ease.

## Options (1)

1. Most excellent.

## Option 1 of 1: Most excellent.

Button text key: `anomaly.260.a`

**Tooltip:** *Adds an Ancient Factory to \[From.GetName\].* (key `anomaly.260.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
- ***Behind the scenes:***
  - **The source:**
    - Add deposit: **Ancient Mining Site**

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
- depth 2: [Mineral Factorial](https://www.stnewhorizons.org/ai/events/anomaly.260.md) (`anomaly.260`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
