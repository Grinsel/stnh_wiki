# Mudd Destroyed

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.33`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.33](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Mudd Destroyed (text key `STH_MirrorUniverse_tng_event.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starship_debris` ([image](https://www.stnewhorizons.org/pictures/starship_debris.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

In a bid to avoid capture Mudd and his crew push the engines to full power, as the ship's engines scream against the tractor beams holding them in place, one of the frigate's warp drives overloads, triggering a chain reaction that destroys all the pirates small fleet in a firey explosion that most importantly destroys the plans we sought.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Is Star: **yes**
  - Remember this globally as target *"terran_crossover_location"*
  - **The planet:**
    - Set Carrier Flag: Terran Crossover Location

## Options (1)

1. Rerieve them for the Empire.

## Option 1 of 1: Rerieve them for the Empire.

Button text key: `STH_MirrorUniverse_tng_event.31.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"event_mudds_country"* is set
    - Destroy country: yes

## Triggered By (1)

Events that fire this event:

- [Message from notorious pirate](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.30.md) (`STH_MirrorUniverse_tng_event.30`) - via option 2 "We will take it by force."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Message from notorious pirate](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.30.md) (`STH_MirrorUniverse_tng_event.30`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Message from notorious pirate](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.30.md) (`STH_MirrorUniverse_tng_event.30`)
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.31.md) (`STH_MirrorUniverse_tng_event.31`)
- depth 1: [Mudd Attempts to flee!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.32.md) (`STH_MirrorUniverse_tng_event.32`)
- depth 1: [Mudd Destroyed](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.33.md) (`STH_MirrorUniverse_tng_event.33`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
