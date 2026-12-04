# Ship Lost in the Badlands

- **Type:** Event
- **ID:** `STH_hazards.7`
- **Listed in:** [Events > STH_hazards](https://www.stnewhorizons.org/ai/events/groups/sth-hazards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.7](https://www.stnewhorizons.org/events.html?namespace=STH_hazards&selectedEvent=STH_hazards.7)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_hazards` (faction: generic, category: misc, 8 events)
- **Title:** Ship Lost in the Badlands (text key `STH_hazards.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_badlands` ([image](https://www.stnewhorizons.org/pictures/badlands.webp))
- **Source file:** `STH_hazard_events.txt`

## Description

We have lost all contact with \[caretakered_ship.GetName\] whilst they were traversing the region known as the Badlands.

There has been no sign of the ship or its crew and no wreckage has been spotted. Plasma storms in the region are making any further investigation too dangerous and we can only assume the ship was lost with all hands.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"caretakered_ship"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Ocampa V
  - Remember this as target *"ocampa_planet"*

## Options (1)

1. A tragic loss.

## Option 1 of 1: A tragic loss.

Button text key: `STH_hazards.7.a`

### Effects

- **The fleet:**
  - Set Location: Event Target:Ocampa Planet

## Triggered By (1)

Events that fire this event:

- [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hazards.1`](https://www.stnewhorizons.org/ai/events/STH_hazards.1.md)
- depth 1: [`STH_hazards.2`](https://www.stnewhorizons.org/ai/events/STH_hazards.2.md)
- depth 1: [\[badlands_ship_damaged_minor.GetName\] damaged in Hostile Region](https://www.stnewhorizons.org/ai/events/STH_hazards.3.md) (`STH_hazards.3`)
- depth 1: [\[badlands_ship_damaged_major.GetName\] suffers serious damage in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.4.md) (`STH_hazards.4`)
- depth 1: [\[badlands_ship_destroyed.GetName\] lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.5.md) (`STH_hazards.5`)
- depth 1: [Ship Lost in the Badlands](https://www.stnewhorizons.org/ai/events/STH_hazards.7.md) (`STH_hazards.7`) <- **this event**
- depth 2: [Crew Recovered](https://www.stnewhorizons.org/ai/events/STH_hazards.6.md) (`STH_hazards.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
