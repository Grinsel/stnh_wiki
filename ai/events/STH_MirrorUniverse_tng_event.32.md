# Mudd Attempts to flee!

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.32`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.32](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Mudd Attempts to flee! (text key `STH_MirrorUniverse_tng_event.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

That dastardly pirate is attempting to escape from us, his small fleet is powering up its engines. We must stop them and obtain those plans before they can escape!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Is Star: **yes**
  - Remember this globally as target *"terran_crossover_location"*
- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this globally as target *"harry_mudd_location"*

## Options (1)

1. Don't let them escape!

## Option 1 of 1: Don't let them escape!

Button text key: `STH_MirrorUniverse_tng_event.32.a`

### Effects

- Set global flag *"terran_crossover_mudd"*
- **Create a new fleet:**
  - Name: Harry Mudd
- **The newly created fleet:**
  - Transfer ownership to: Target "terran empire"
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship
    - Graphical Culture: Mercenary 01
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Destroyer
    - Graphical Culture: Mercenary 01
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Destroyer
    - Graphical Culture: Mercenary 01
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Mercenary 01
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Patrol Frigate
    - Graphical Culture: Mercenary 01
    - Prefix: **no**
  - Transfer ownership to: Target "event mudds country"
  - Assign leader: Target "harry mudd"
  - Set Location: Event Target:Harry Mudd Location
  - Set fleet flag *"harry_mudd_fleet"*
  - Set Fleet Stance: Aggressive
  - Set Aggro Range Measure From: Self
  - +150 Set Aggro Range

### Flags set

`harry_mudd_fleet`, `terran_crossover_mudd`

## Triggered By (1)

Events that fire this event:

- [Message from notorious pirate](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.30.md) (`STH_MirrorUniverse_tng_event.30`) - via option 2 "We will take it by force."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Message from notorious pirate](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.30.md) (`STH_MirrorUniverse_tng_event.30`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Message from notorious pirate](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.30.md) (`STH_MirrorUniverse_tng_event.30`)
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.31.md) (`STH_MirrorUniverse_tng_event.31`)
- depth 1: [Mudd Attempts to flee!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.32.md) (`STH_MirrorUniverse_tng_event.32`) <- **this event**
- depth 1: [Mudd Destroyed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.33.md) (`STH_MirrorUniverse_tng_event.33`)

## Flags set by this event

`harry_mudd_fleet`, `terran_crossover_mudd`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
