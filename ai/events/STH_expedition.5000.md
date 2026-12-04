# STH_expedition.5000

- **Type:** Event
- **ID:** `STH_expedition.5000`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.5000](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.5000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"deep_space_system"* is set
  - Remember this as target *"deep_space_system"*

## Triggered By (1)

Events that fire this event:

- [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2000.md) (`STH_expedition_4.2000`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md)
- depth 1: [A new 3 year mission awaits](https://www.stnewhorizons.org/ai/events/STH_expedition.1.md) (`STH_expedition.1`)
- depth 2: [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`)
- depth 3: [Recall Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) (`STH_expedition.5001`)
- depth 3: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2000.md) (`STH_expedition_4.2000`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.1001.md) (`STH_expedition.1001`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.4.md) (`STH_expedition.4`)
- depth 4: [`STH_expedition.5000`](https://www.stnewhorizons.org/ai/events/STH_expedition.5000.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
