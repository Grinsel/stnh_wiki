# USS Enterprise NCC-1701-G Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.171`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.171](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.171)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Enterprise NCC-1701-G Commissioned (text key `STH_shipyards.171.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

Space, the final frontier. These are the voyages of the Starship Enterprise. Its continuing mission, to explore strange new worlds, to seek out new life and new civilizations, to boldly go where no one has gone before!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"enterprise_g_neo_connie"*
- Remove country flag *"enterprise_g_excalibur"*
- **Create a new fleet:**
  - **Settings:**
  - Name: Enterprise-G
  - **Effect:**
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: ROOT -> Owner
    - Set fleet flag *"flag_ship_enterpriseg"*
    - Remember this as target *"heroship_enterpriseG"*
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Flagship VIII
      - Graphical Culture: Root
      - **Effect:**
        - Set ship flag *"preset_reg"*
        - Set ship flag *"military_ship_enterprise"*
    - **Set Location:**
      - **Target:** event_target:utopia_planitia_planet
      - +5 Distance
      - +100 Angle
- **If the following is true:**
  - Country flag *"terran_empire"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterpriseG"*
    - Set ship flag *"legend_ship"*
    - Rename to **"ISS Enterprise NCC-1701-G"**
    - Apply modifier **"TNG2"** for -1 days
    - Apply modifier **"Enterprise-G"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterpriseG"*
    - Set ship flag *"legend_ship"*
    - Rename to **"CSS World Razer NCC-1701-G"**
    - Apply modifier **"TNG2"** for -1 days
    - Apply modifier **"Enterprise-G"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - **None of the following:**
    - Country flag *"terran_empire"* is set
    - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterpriseG"*
    - Set ship flag *"legend_ship"*
    - Rename to **"USS Enterprise NCC-1701-G"**
    - Apply modifier **"TNG2"** for -1 days
    - Apply modifier **"Enterprise-G"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Sth Advanced Shipyard Finish Construction: **yes**
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"flag_ship_owned"*
- Set country flag *"enterpriseG_comissioned"*

### Flags set

`enterpriseG_comissioned`, `flag_ship_owned`

## Triggered By (1)

Events that fire this event:

- [To Boldly Go...](https://www.stnewhorizons.org/ai/events/STH_shipyards.170.md) (`STH_shipyards.170`) - via option 1 "The Constitution III."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [To Boldly Go...](https://www.stnewhorizons.org/ai/events/STH_shipyards.170.md) (`STH_shipyards.170`)
- depth 9: [USS Enterprise NCC-1701-G Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.171.md) (`STH_shipyards.171`) <- **this event**

## Flags set by this event

`enterprise_g_neo_connie`, `enterpriseG_comissioned`, `flag_ship_enterpriseg`, `flag_ship_owned`, `hero_ship`, `hero_ship_enterpriseG`, `legend_ship`, `military_ship_enterprise`, `preset_reg`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
