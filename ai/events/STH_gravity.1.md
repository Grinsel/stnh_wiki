# STH_gravity.1

- **Type:** Event
- **ID:** `STH_gravity.1`
- **Listed in:** [Events > STH_gravity](https://www.stnewhorizons.org/ai/events/groups/sth-gravity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gravity&selectedEvent=STH_gravity.1](https://www.stnewhorizons.org/events.html?namespace=STH_gravity&selectedEvent=STH_gravity.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gravity` (faction: generic, category: anomaly, 6 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Source file:** `STH_anomaly_gravity.txt`

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **65:**
    - Trigger event [STH_gravity.2](https://www.stnewhorizons.org/ai/events/STH_gravity.2.md) after 5 days
  - **35:**
    - **Modifier:**
      - `factor = 0`
      - Is Hero Ship: OR Ship flag *"hero_ship"* is set
    - Trigger event [STH_gravity.3](https://www.stnewhorizons.org/ai/events/STH_gravity.3.md) after 1 days

## Triggers (2)

Events this event fires:

- [Crashed ships detected](https://www.stnewhorizons.org/ai/events/STH_gravity.2.md) (`STH_gravity.2`) - from the event's own effects (not a specific option)
- [Our ship has crashed](https://www.stnewhorizons.org/ai/events/STH_gravity.3.md) (`STH_gravity.3`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_gravity.1`](https://www.stnewhorizons.org/ai/events/STH_gravity.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gravity.1`](https://www.stnewhorizons.org/ai/events/STH_gravity.1.md) <- **this event**
- depth 1: [Crashed ships detected](https://www.stnewhorizons.org/ai/events/STH_gravity.2.md) (`STH_gravity.2`)
- depth 1: [Our ship has crashed](https://www.stnewhorizons.org/ai/events/STH_gravity.3.md) (`STH_gravity.3`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
