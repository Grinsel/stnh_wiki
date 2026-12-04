# Basics - Retaking the ship

- **Type:** Event
- **ID:** `STH_caretaker.64`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.64](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.64)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Basics - Retaking the ship (text key `STH_caretaker.64.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The rescuers track down the ship, which has still not been repaired, apparently our technology is proving a challenge. With the shields down our boarding parties should be able to board the ship easily enough. Our ship is our home and our chance to get home, we cannot abandoned her to these alien aggressors. Prepare the crew to take back the ship. Our alien rescues restate their desire to help stake a blow against the species that has continually hounded them, however the risk to the aliens would be great and many of them could be killed due to their inferior training. Should we accept their help or storm the ship solo.

## Options (2)

1. Refuse help.
2. Accept help.

## Option 1 of 2: Refuse help.

Button text key: `STH_caretaker.64.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_caretaker.65](https://www.stnewhorizons.org/ai/events/STH_caretaker.65.md)
    - **30:**
      - Trigger event [STH_caretaker.66](https://www.stnewhorizons.org/ai/events/STH_caretaker.66.md)
    - **15:**
      - Trigger event [STH_caretaker.67](https://www.stnewhorizons.org/ai/events/STH_caretaker.67.md)
    - **10:**
      - Trigger event [STH_caretaker.68](https://www.stnewhorizons.org/ai/events/STH_caretaker.68.md)
    - **5:**
      - Trigger event [STH_caretaker.69](https://www.stnewhorizons.org/ai/events/STH_caretaker.69.md)

### Triggers events

- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.65.md) (`STH_caretaker.65`)
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.66.md) (`STH_caretaker.66`)
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.67.md) (`STH_caretaker.67`)
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.68.md) (`STH_caretaker.68`)
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.69.md) (`STH_caretaker.69`)

## Option 2 of 2: Accept help.

Button text key: `STH_caretaker.64.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_caretaker.70](https://www.stnewhorizons.org/ai/events/STH_caretaker.70.md)
    - **25:**
      - Trigger event [STH_caretaker.71](https://www.stnewhorizons.org/ai/events/STH_caretaker.71.md)

### Triggers events

- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.70.md) (`STH_caretaker.70`)
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.71.md) (`STH_caretaker.71`)

## Triggered By (1)

Events that fire this event:

- [Basics - Rescue at last](https://www.stnewhorizons.org/ai/events/STH_caretaker.62.md) (`STH_caretaker.62`) - via option 1 "Let's take back our ship!"

## Triggers (7)

Events this event fires:

- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.65.md) (`STH_caretaker.65`) - from option 1
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.66.md) (`STH_caretaker.66`) - from option 1
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.67.md) (`STH_caretaker.67`) - from option 1
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.68.md) (`STH_caretaker.68`) - from option 1
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.69.md) (`STH_caretaker.69`) - from option 1
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.70.md) (`STH_caretaker.70`) - from option 2
- [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.71.md) (`STH_caretaker.71`) - from option 2

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md)
- depth 8: [The adventure continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.18.md) (`STH_caretaker.18`)
- depth 9: [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`)
- depth 10: [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`)
- depth 11: [Basics - conclusion](https://www.stnewhorizons.org/ai/events/STH_caretaker.72.md) (`STH_caretaker.72`)
- depth 12: [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.65.md) (`STH_caretaker.65`)
- depth 13: [Basics - Retaking the ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.64.md) (`STH_caretaker.64`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
