# ...Almost Too Much to Handle

- **Type:** Event
- **ID:** `STH_caretaker.108`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.108](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** ...Almost Too Much to Handle (text key `STH_caretaker.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerArray` ([image](https://www.stnewhorizons.org/pictures/caretakerArray.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The ship is now vibrating at such a frequency and all the crew know is the fury of the small innocent looking child, they now only have seconds left.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set variable *"voyaging_leader_health"* = -20

## Options (1)

1. He ASKED us to do it.

## Option 1 of 1: He ASKED us to do it.

Button text key: `STH_caretaker.108.a`

### Effects

- **Randomly choose one of:**
  - **90:**
    - Trigger event [STH_caretaker.109](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) after 1 days
  - **10:**
    - Trigger event [STH_caretaker.110](https://www.stnewhorizons.org/ai/events/STH_caretaker.110.md) after 1 days

### Triggers events

- [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`)
- [Cold Fires - The End](https://www.stnewhorizons.org/ai/events/STH_caretaker.110.md) (`STH_caretaker.110`)

## Triggered By (1)

Events that fire this event:

- [The Pain Increases](https://www.stnewhorizons.org/ai/events/STH_caretaker.107.md) (`STH_caretaker.107`) - via option 1 "We DID NOT do it."

## Triggers (2)

Events this event fires:

- [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`) - from option 1
- [Cold Fires - The End](https://www.stnewhorizons.org/ai/events/STH_caretaker.110.md) (`STH_caretaker.110`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 10.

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
- depth 10: [...Almost Too Much to Handle](https://www.stnewhorizons.org/ai/events/STH_caretaker.108.md) (`STH_caretaker.108`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
