# STH_romulan_flavour.99

- **Type:** Event
- **ID:** `STH_romulan_flavour.99`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.99](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.99)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_romulan_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 50
- Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
  - **25:**
    - Trigger event [STH_romulan_flavour.100](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.100.md) after 50 days
  - **25:**
    - Trigger event [STH_romulan_flavour.1000](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1000.md) after 50 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (2)

Events this event fires:

- [The Wait](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.100.md) (`STH_romulan_flavour.100`) - from the event's own effects (not a specific option)
- [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1000.md) (`STH_romulan_flavour.1000`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_romulan_flavour.99`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.99.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.99`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.99.md) <- **this event**
- depth 1: [The Wait](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.100.md) (`STH_romulan_flavour.100`)
- depth 1: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1000.md) (`STH_romulan_flavour.1000`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1001.md) (`STH_romulan_flavour.1001`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1002.md) (`STH_romulan_flavour.1002`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1003.md) (`STH_romulan_flavour.1003`)
- depth 2: [Latrunculo](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1004.md) (`STH_romulan_flavour.1004`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
