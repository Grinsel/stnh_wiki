# STH_gamma.140

- **Type:** Event
- **ID:** `STH_gamma.140`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.140](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.140)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_gamma_events.txt`

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*
- **Randomly choose one of:**
  - **33:**
    - Trigger event [STH_gamma.141](https://www.stnewhorizons.org/ai/events/STH_gamma.141.md) after 2 days
  - **33:**
    - Trigger event [STH_gamma.142](https://www.stnewhorizons.org/ai/events/STH_gamma.142.md) after 2 days
  - **33:**
    - Trigger event [STH_gamma.143](https://www.stnewhorizons.org/ai/events/STH_gamma.143.md) after 2 days

## Triggered By (9)

Events that fire this event:

- [`STH_gamma.101`](https://www.stnewhorizons.org/ai/events/STH_gamma.101.md) - via its own effects (not a specific option)
- [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md) - via its own effects (not a specific option)
- [`STH_gamma.103`](https://www.stnewhorizons.org/ai/events/STH_gamma.103.md) - via its own effects (not a specific option)
- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) - via its own effects (not a specific option)
- [`STH_gamma.202`](https://www.stnewhorizons.org/ai/events/STH_gamma.202.md) - via its own effects (not a specific option)
- [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) - via its own effects (not a specific option)
- [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md) - via its own effects (not a specific option)
- [`STH_gamma.302`](https://www.stnewhorizons.org/ai/events/STH_gamma.302.md) - via its own effects (not a specific option)
- [`STH_gamma.303`](https://www.stnewhorizons.org/ai/events/STH_gamma.303.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [A new nebula discovered](https://www.stnewhorizons.org/ai/events/STH_gamma.141.md) (`STH_gamma.141`) - from the event's own effects (not a specific option)
- [A new nebula discovered](https://www.stnewhorizons.org/ai/events/STH_gamma.142.md) (`STH_gamma.142`) - from the event's own effects (not a specific option)
- [Ambush at the Nebula](https://www.stnewhorizons.org/ai/events/STH_gamma.143.md) (`STH_gamma.143`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [`STH_gamma.140`](https://www.stnewhorizons.org/ai/events/STH_gamma.140.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
