# STH_dreman_event.7

- **Type:** Event
- **ID:** `STH_dreman_event.7`
- **Listed in:** [Events > STH_dreman_event](https://www.stnewhorizons.org/ai/events/groups/sth-dreman-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dreman_event&selectedEvent=STH_dreman_event.7](https://www.stnewhorizons.org/events.html?namespace=STH_dreman_event&selectedEvent=STH_dreman_event.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dreman_event` (faction: romulan, category: anomaly, 7 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_anomaly_benev.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - **Modifier:**
      - `factor = 0`
      - Is a subject/vassal
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Planet Benev Selec
      - **Carrier Event:**
        - Id: STH Dreman Event.2
        - `days = 5`
  - **50:**

## Triggered By (1)

Events that fire this event:

- [`STH_dreman_event.1001`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_dreman_event.1001`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dreman_event.1001`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1001.md)
- depth 1: [A planet on the edge of destruction](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1.md) (`STH_dreman_event.1`)
- depth 1: [`STH_dreman_event.7`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.7.md) <- **this event**
- depth 2: [Save the Colony](https://www.stnewhorizons.org/ai/events/STH_dreman_event.3.md) (`STH_dreman_event.3`)
- depth 2: [Crack the Planet](https://www.stnewhorizons.org/ai/events/STH_dreman_event.4.md) (`STH_dreman_event.4`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
