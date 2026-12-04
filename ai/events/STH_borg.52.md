# STH_borg.52

- **Type:** Event
- **ID:** `STH_borg.52`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.52](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Former Drone Country: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Owned Pop Group:**
  - **Where:**
    - **None of these:**
      - Has trait **Assimilated**
      - Has trait **Partially Assimilated**
  - **Partially Assimilate Pop 1:**
    - Assimilator: Root
  - **The planet:**
    - **Carrier Event:**
      - Id: STH Borg.55

## Triggered By (1)

Events that fire this event:

- [`STH_borg.50`](https://www.stnewhorizons.org/ai/events/STH_borg.50.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_borg.50`](https://www.stnewhorizons.org/ai/events/STH_borg.50.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.50`](https://www.stnewhorizons.org/ai/events/STH_borg.50.md)
- depth 1: [`STH_borg.51`](https://www.stnewhorizons.org/ai/events/STH_borg.51.md)
- depth 1: [`STH_borg.52`](https://www.stnewhorizons.org/ai/events/STH_borg.52.md) <- **this event**
- depth 1: [`STH_borg.61`](https://www.stnewhorizons.org/ai/events/STH_borg.61.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
