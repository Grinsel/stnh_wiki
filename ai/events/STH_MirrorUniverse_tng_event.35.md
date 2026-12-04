# Shattered Mirror

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.35`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.35](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.35)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Shattered Mirror (text key `STH_MirrorUniverse_tng_event.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

With Mudd's fleet in ruins and the pirate lord himself lying prone at the feet of our Emperor, we can now gather a fleet to travel to the prime universe to obtain the plans.

As Mudd attempts to grovel and beg for mercy \[Root.GetRulerName\] raises the sword of the Empire and ends his bargaining.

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

- **Enable special project:**
  - Name: Shattered Mirror
  - Location: Event Target:Terran Crossover Location
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"event_mudds_country"* is set
    - Destroy country: yes

## Triggered By (1)

Events that fire this event:

- [`STH_MirrorUniverse_tng_event.34`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.34.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_MirrorUniverse_tng_event.34`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.34.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_tng_event.34`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.34.md)
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.35.md) (`STH_MirrorUniverse_tng_event.35`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
