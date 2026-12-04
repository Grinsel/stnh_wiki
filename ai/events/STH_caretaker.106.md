# The Pain Continues

- **Type:** Event
- **ID:** `STH_caretaker.106`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.106](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The Pain Continues (text key `STH_caretaker.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerArray` ([image](https://www.stnewhorizons.org/pictures/caretakerArray.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The plees of the crew have no impact on the small child, who continues to repeat herself over and over whilst the ship and crew scream and shudder under the onslaught.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"voyaging_leader_health"* = -10
- **Target "voyager ship leader":**
  - -10 Add Experience

## Options (1)

1. Please... stop.

## Option 1 of 1: Please... stop.

Button text key: `STH_caretaker.106.a`

### Effects

- **Randomly choose one of:**
  - **60:**
    - Trigger event [STH_caretaker.109](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) after 1 days
  - **40:**
    - Trigger event [STH_caretaker.107](https://www.stnewhorizons.org/ai/events/STH_caretaker.107.md) after 1 days

### Triggers events

- [The Pain Increases](https://www.stnewhorizons.org/ai/events/STH_caretaker.107.md) (`STH_caretaker.107`)
- [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`)

## Triggered By (1)

Events that fire this event:

- [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`) - via option 1 "We did not kill him.", option 2 "Stop!", option 3 "You are killing us!"

## Triggers (2)

Events this event fires:

- [The Pain Increases](https://www.stnewhorizons.org/ai/events/STH_caretaker.107.md) (`STH_caretaker.107`) - from option 1
- [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - The End](https://www.stnewhorizons.org/ai/events/STH_caretaker.110.md) (`STH_caretaker.110`)
- depth 10: [...Almost Too Much to Handle](https://www.stnewhorizons.org/ai/events/STH_caretaker.108.md) (`STH_caretaker.108`)
- depth 11: [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`)
- depth 12: [The Pain Continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.106.md) (`STH_caretaker.106`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
