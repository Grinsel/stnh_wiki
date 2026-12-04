# STH_synthetics.15

- **Type:** Event
- **ID:** `STH_synthetics.15`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.15](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.15)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_synthetic_revolution_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The fleet:**
    - **Not:** Fleet flag *"the_la_sirena"* is set
- **Then do:**
  - **The owner:**
    - **Abort Special Project:**
      - Type: Recruit Synthetics Expert
  - Trigger event [STH_synthetics.16](https://www.stnewhorizons.org/ai/events/STH_synthetics.16.md)
- **Otherwise:**
  - **The leader:**
    - +150 Add Experience

## Triggers (1)

Events this event fires:

- [Rescue mission failed](https://www.stnewhorizons.org/ai/events/STH_synthetics.16.md) (`STH_synthetics.16`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_synthetics.15`](https://www.stnewhorizons.org/ai/events/STH_synthetics.15.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_synthetics.15`](https://www.stnewhorizons.org/ai/events/STH_synthetics.15.md) <- **this event**
- depth 1: [Rescue mission failed](https://www.stnewhorizons.org/ai/events/STH_synthetics.16.md) (`STH_synthetics.16`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
