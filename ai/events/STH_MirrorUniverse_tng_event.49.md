# The ISS Deimos

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.49`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.49](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.49)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** The ISS Deimos (text key `STH_MirrorUniverse_tng_event.49.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_deimos_class` ([image](https://www.stnewhorizons.org/pictures/deimos_class.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

Just like the Greek god of Terror, the Deimos class strikes fear into the hearts of our foes, with its slick stealth hull and fearsome array of cutting-edge weapons the Deimos is a true terror in battle.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this as target *"capital_location"*

## Options (1)

1. A fine new ship.

## Option 1 of 1: A fine new ship.

Button text key: `STH_MirrorUniverse_tng_event.49.a`

### Effects

- **Create a new fleet:**
  - Name: ISS Deimos
  - **Settings:**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: ROOT
    - **Create a new ship:**
      - Name: ISS Deimos NA-500
      - Random Existing Design: Stealth Escort III
      - Graphical Culture: Terran
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"ISS_deimos"*
        - Set ship flag *"legend_ship"*
        - Set ship flag *"legend_deimos"*
        - Set ship flag *"preset_reg"*
        - Set ship flag *"terran_hero_ship"*
        - Apply modifier **"Hero Vessel"** for -1 days
        - Apply modifier **"Dedicated Named Vessel"** for -1 days
        - Apply modifier **"Enterprise-C"** for -1 days
        - Apply modifier **"Defiant-A"** for -1 days
        - Set Ship Registry: **no**
    - **Set Location:**
      - **Target:** event_target:capital_location
      - +5 Distance
      - +0 Angle

### Flags set

`ISS_deimos`, `legend_deimos`, `legend_ship`, `preset_reg`, `terran_hero_ship`

## Triggered By (4)

Events that fire this event:

- [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.40.md) (`STH_MirrorUniverse_tng_event.40`) - via option 2 "Bring the plans to us."
- [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.44.md) (`STH_MirrorUniverse_tng_event.44`) - via option 2 "Bring the plans to us."
- [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.45.md) (`STH_MirrorUniverse_tng_event.45`) - via option 2 "Recruit Eddington.", option 5 "Kill Eddington."
- [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.47.md) (`STH_MirrorUniverse_tng_event.47`) - via option 2 "Build the Deimos."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md)
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`)
- depth 2: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.40.md) (`STH_MirrorUniverse_tng_event.40`)
- depth 3: [The ISS Deimos](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.49.md) (`STH_MirrorUniverse_tng_event.49`) <- **this event**

## Flags set by this event

`ISS_deimos`, `legend_deimos`, `legend_ship`, `preset_reg`, `terran_hero_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
