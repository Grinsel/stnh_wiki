# The ISS Aledo

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.50`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.50](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** The ISS Aledo (text key `STH_MirrorUniverse_tng_event.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_texas` ([image](https://www.stnewhorizons.org/pictures/texas.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

The Aledo, based on the Texas Class from the Prime Universe, takes the AI-driven design from that Universe and replaces it with a cut-throat Terran crew eager to put its cutting edge weapons to good use.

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
  - Name: ISS Texas
  - **Settings:**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
  - **Effect:**
    - Transfer ownership to: ROOT
    - **Create a new ship:**
      - Name: ISS Texas NA-01
      - Random Existing Design: Automated Heavy Escort
      - Graphical Culture: Terran
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"ISS_texas"*
        - Set ship flag *"legend_ship"*
        - Set ship flag *"legend_texas"*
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

`ISS_texas`, `legend_ship`, `legend_texas`, `preset_reg`, `terran_hero_ship`

## Triggered By (4)

Events that fire this event:

- [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.40.md) (`STH_MirrorUniverse_tng_event.40`) - via option 3 "Bring the plans to us."
- [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.44.md) (`STH_MirrorUniverse_tng_event.44`) - via option 3 "Bring the plans to us."
- [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.45.md) (`STH_MirrorUniverse_tng_event.45`) - via option 3 "Recruit Eddington.", option 6 "Kill Eddington."
- [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.47.md) (`STH_MirrorUniverse_tng_event.47`) - via option 3 "Build the Texas Class."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md)
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`)
- depth 2: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.40.md) (`STH_MirrorUniverse_tng_event.40`)
- depth 3: [The ISS Aledo](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.50.md) (`STH_MirrorUniverse_tng_event.50`) <- **this event**

## Flags set by this event

`ISS_texas`, `legend_ship`, `legend_texas`, `preset_reg`, `terran_hero_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
