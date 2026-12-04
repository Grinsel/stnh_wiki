# Chekov, butcher of the Denevan Massacre joins the Fight

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.19`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.19](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Chekov, butcher of the Denevan Massacre joins the Fight (text key `STH_MirrorUniverse_tng_event.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

Emperor \[Root.GetRulerName\], I hear the call of battle and I answer as a Terran loyal to you and to the Empire, we stand ready to join the battle and fight for the future of the Empire!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Pavel Chekov
  - +59 Set Age
  - +3 Skill
  - Gender: Male
  - Randomize Traits: **no**
  - Background Planet: Event Target:EarthPlanet
  - **Traits:**
    - Trait: Security Chief
    - Trait: Devious
    - Trait: Rear Admiral
  - **Effect:**
    - Change Background Job: Chief Tactical Officer
    - Set leader flag *"pavel_chekov"*
    - Change Leader Portrait: Pavel Chekov (Old)
    - Remember this as target *"paval_chekov"*
    - Legend Hero Recruit Message: **yes**
    - Remember this globally as target *"pavel_chekov"*
    - Set leader flag *"stnh_hero_leader"*

## Options (1)

1. Long Live the Empire!

## Option 1 of 1: Long Live the Empire!

Button text key: `STH_MirrorUniverse_tng_event.19.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_tng_event.20](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.20.md) after 10 days (random delay up to 3 days)
- **Create a new fleet:**
  - **Settings:**
  - Name: ISS Reliant
  - **Effect:**
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: Target "terran empire"
    - Set fleet flag *"legend_reliant"*
    - Remember this as target *"legend_reliant"*
    - **Create a new ship:**
      - Name: ISS Reliant NCC-1864
      - Random Existing Design: Explorer III
      - Graphical Culture: Terran
      - Prefix: **no**
      - **Effect:**
        - Set ship flag *"preset_reg"*
    - **Set Location:**
      - **Target:** root.capital_scope
      - +5 Distance
      - +100 Angle
    - Assign leader: Target "pavel chekov"
- **The newly created ship:**
  - Set ship flag *"legend_reliant"*
  - Set ship flag *"legend_ship"*
  - Apply modifier **"TOS"** for -1 days
  - Apply modifier **"Dedicated Named Vessel"** for -1 days

### Triggers events

- [La'an Noonien-Singh heir to the legacy of Khan](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.20.md) (`STH_MirrorUniverse_tng_event.20`)

### Flags set

`legend_reliant`, `legend_ship`, `preset_reg`

## Triggered By (1)

Events that fire this event:

- [Hope Prevails](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.17.md) (`STH_MirrorUniverse_tng_event.17`) - via option 1 "Then it is war."

## Triggers (1)

Events this event fires:

- [La'an Noonien-Singh heir to the legacy of Khan](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.20.md) (`STH_MirrorUniverse_tng_event.20`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- depth 4: [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`)
- depth 5: [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md)
- depth 6: [Admiral Kirk!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.3.md) (`STH_MirrorUniverse_tng_event.3`)
- depth 7: [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`)
- depth 8: [The ISS Charon](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.8.md) (`STH_MirrorUniverse_tng_event.8`)
- depth 9: [A Mirror Reforged](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) (`STH_MirrorUniverse_tng_event.11`)
- depth 10: [Long Live the Empire!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.15.md) (`STH_MirrorUniverse_tng_event.15`)
- depth 11: [Message from Earth](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.16.md) (`STH_MirrorUniverse_tng_event.16`)
- depth 12: [Hope Prevails](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.17.md) (`STH_MirrorUniverse_tng_event.17`)
- depth 13: [Chekov, butcher of the Denevan Massacre joins the Fight](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.19.md) (`STH_MirrorUniverse_tng_event.19`) <- **this event**

## Flags set by this event

`legend_reliant`, `legend_ship`, `pavel_chekov`, `preset_reg`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
