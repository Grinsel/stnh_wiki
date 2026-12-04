# STH_dreman_event.1001

- **Type:** Event
- **ID:** `STH_dreman_event.1001`
- **Listed in:** [Events > STH_dreman_event](https://www.stnewhorizons.org/ai/events/groups/sth-dreman-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dreman_event&selectedEvent=STH_dreman_event.1001](https://www.stnewhorizons.org/events.html?namespace=STH_dreman_event&selectedEvent=STH_dreman_event.1001)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dreman_event` (faction: romulan, category: anomaly, 7 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_anomaly_benev.txt`

## Trigger Conditions

The event can only fire if:

- The star system exists
- **The star system:**
  - **Any System Planet:**
    - Has Carrier Flag: Planet Benev Selec

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Is player-controlled
- **Then do:**
  - **The owner:**
    - Trigger event [STH_dreman_event.1](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1.md) after 5 days
- **Otherwise:**
  - **The owner:**
    - Trigger event [STH_dreman_event.7](https://www.stnewhorizons.org/ai/events/STH_dreman_event.7.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_building_starbase_outpost`

## Triggers (2)

Events this event fires:

- [A planet on the edge of destruction](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1.md) (`STH_dreman_event.1`) - from the event's own effects (not a specific option)
- [`STH_dreman_event.7`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.7.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_dreman_event.1001`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1001.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dreman_event.1001`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1001.md) <- **this event**
- depth 1: [A planet on the edge of destruction](https://www.stnewhorizons.org/ai/events/STH_dreman_event.1.md) (`STH_dreman_event.1`)
- depth 1: [`STH_dreman_event.7`](https://www.stnewhorizons.org/ai/events/STH_dreman_event.7.md)
- depth 2: [Save the Colony](https://www.stnewhorizons.org/ai/events/STH_dreman_event.3.md) (`STH_dreman_event.3`)
- depth 2: [Crack the Planet](https://www.stnewhorizons.org/ai/events/STH_dreman_event.4.md) (`STH_dreman_event.4`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
