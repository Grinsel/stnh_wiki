# STH_shades_of_grey.2

- **Type:** Event
- **ID:** `STH_shades_of_grey.2`
- **Listed in:** [Events > STH_shades_of_grey](https://www.stnewhorizons.org/ai/events/groups/sth-shades-of-grey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shades_of_grey&selectedEvent=STH_shades_of_grey.2](https://www.stnewhorizons.org/events.html?namespace=STH_shades_of_grey&selectedEvent=STH_shades_of_grey.2)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_shades_of_grey` (faction: generic, category: anomaly, 9 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Source file:** `STH_anomaly_shades_of_grey.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **90:**
    - Trigger event [STH_shades_of_grey.3](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.3.md)
  - **10:**
    - Trigger event [STH_shades_of_grey.4](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.4.md)

## Triggered By (1)

Events that fire this event:

- [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.1.md) (`STH_shades_of_grey.1`) - via option 3 "Spend the Cordrazine."

## Triggers (2)

Events this event fires:

- [Members of the survey team recovering](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.3.md) (`STH_shades_of_grey.3`) - from the event's own effects (not a specific option)
- [We ran out of time](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.4.md) (`STH_shades_of_grey.4`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.1.md) (`STH_shades_of_grey.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.1.md) (`STH_shades_of_grey.1`)
- depth 1: [`STH_shades_of_grey.2`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.2.md) <- **this event**
- depth 1: [`STH_shades_of_grey.5`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.5.md)
- depth 1: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.8.md) (`STH_shades_of_grey.8`)
- depth 2: [Members of the survey team recovering](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.3.md) (`STH_shades_of_grey.3`)
- depth 2: [We ran out of time](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.4.md) (`STH_shades_of_grey.4`)
- depth 2: [Our leader awakens](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.6.md) (`STH_shades_of_grey.6`)
- depth 2: [Most members of the survey team lost](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.7.md) (`STH_shades_of_grey.7`)
- depth 2: [`STH_shades_of_grey.9`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
