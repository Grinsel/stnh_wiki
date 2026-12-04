# STH_gamma.123

- **Type:** Event
- **ID:** `STH_gamma.123`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.123](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.123)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_gamma_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **90:**
    - Trigger event [STH_gamma.124](https://www.stnewhorizons.org/ai/events/STH_gamma.124.md) after 7 days (random delay up to 2 days)
  - **10:**
    - **Modifier:**
      - `factor = 10`
      - **The leader:**
        - Is Medical Leader: **yes**
    - Trigger event [STH_gamma.129](https://www.stnewhorizons.org/ai/events/STH_gamma.129.md) after 7 days (random delay up to 2 days)

## Triggered By (1)

Events that fire this event:

- [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.122.md) (`STH_gamma.122`) - via option 1 "Attempt to find a cure."

## Triggers (2)

Events this event fires:

- [Unable to find a cure for the Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.124.md) (`STH_gamma.124`) - from the event's own effects (not a specific option)
- [The Quickening, a cure found](https://www.stnewhorizons.org/ai/events/STH_gamma.129.md) (`STH_gamma.129`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Unable to find a cure for the Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.124.md) (`STH_gamma.124`)
- depth 5: [`STH_gamma.123`](https://www.stnewhorizons.org/ai/events/STH_gamma.123.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
