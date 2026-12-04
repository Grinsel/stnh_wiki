# STH_militaryship.113

- **Type:** Event
- **ID:** `STH_militaryship.113`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.113](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.113)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_military_ship_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set fleet flag *"fleet_envoy_transport"*
- **The leader:**
  - Remember this as target *"militarymissionLeader_carrying_envoy"*
  - **Add Timed Trait:**
    - Trait: Leader is Escorting a Diplomat
    - `days = 2000`
- **Pick a random country:**
  - **Where:**
    - Country flag *"militarymission_escort_country2"* is set
  - Trigger event [STH_militaryship.114](https://www.stnewhorizons.org/ai/events/STH_militaryship.114.md) after 1 days

## Triggers (1)

Events this event fires:

- [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.114.md) (`STH_militaryship.114`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.102.md) (`STH_militaryship.102`)
- depth 1: [`STH_militaryship.105`](https://www.stnewhorizons.org/ai/events/STH_militaryship.105.md)
- depth 2: [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.106.md) (`STH_militaryship.106`)
- depth 3: [Diplomat Escort](https://www.stnewhorizons.org/ai/events/STH_militaryship.107.md) (`STH_militaryship.107`)
- depth 4: [Diplomat Escort - Success](https://www.stnewhorizons.org/ai/events/STH_militaryship.114.md) (`STH_militaryship.114`)
- depth 5: [`STH_militaryship.113`](https://www.stnewhorizons.org/ai/events/STH_militaryship.113.md) <- **this event**

## Flags set by this event

`fleet_envoy_transport`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
