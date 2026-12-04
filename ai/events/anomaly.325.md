# Crushed Cruiser

- **Type:** Event
- **ID:** `anomaly.325`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.325](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.325)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Crushed Cruiser (text key `anomaly.325.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `anomaly_events_1.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The shattered remnants of a cruiser-sized starship can be detected in a decaying orbit deep inside the atmosphere of \[From.GetName\]. It appears to have ventured far into the gas giant's atmosphere, perhaps in a desperate attempt to escape a pursuer, only to be crushed by the atmospheric pressure.

The vessel is too deep to be salvaged, but a structural scan of the wreckage has provided us with some interesting engineering data.

## Description variant 2 of 2

The shattered remnants of a primitive starship can be detected in a decaying orbit deep inside the atmosphere of \[From.GetName\]. It appears to have ventured far into the gas giant's atmosphere, perhaps in a desperate attempt to escape a pursuer, only to be crushed by the atmospheric pressure.

The vessel is too deep to be assimilated, but a structural sensor sweep of the wreckage has provided us with some interesting engineering data which we could add to the Collective.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (2)

1. A remarkable vessel.
2. Its technological distinctiveness will be added to our own.

## Option 1 of 2: A remarkable vessel.

Button text key: `anomaly.325.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

## Option 2 of 2: Its technological distinctiveness will be added to our own.

Button text key: `anomaly.325.a.borg`

### Effects

- **Exclusive Trigger:**
  - **The owner:**
    - Is an Assimilator empire
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Crushed Cruiser](https://www.stnewhorizons.org/ai/events/anomaly.325.md) (`anomaly.325`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
