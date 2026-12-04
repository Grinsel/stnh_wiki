# USS Enterprise NCC-1701-F Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.164`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.164](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.164)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Enterprise NCC-1701-F Commissioned (text key `STH_shipyards.164.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_enterpriseF` ([image](https://www.stnewhorizons.org/pictures/odyssey_class.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The most advanced ship yet produced by Starfleet has the honour of bearing the title of the legendary Enterprise. This vessel sets forth to continue the legacy of the ships that have come before.

Complete with the most advanced offensive and defensive arsenal and a state of the art warp drive, this Enterprise can boldly go where no man has gone before...

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"fed_exploration_cruiser_ody_decom"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Settings:**
  - Name: Enterprise-F
  - **Effect:**
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: ROOT -> Owner
    - Set fleet flag *"flag_ship_odyssey"*
    - Remember this as target *"heroship_enterpriseF"*
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Flagship VII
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
    - Set ship flag *"hero_ship_enterpriseF"*
    - Set ship flag *"legend_ship"*
    - Rename to **"ISS Enterprise NCC-1701-F"**
    - Apply modifier **"TNG2"** for -1 days
    - Apply modifier **"Enterprise-F"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterpriseF"*
    - Set ship flag *"legend_ship"*
    - Rename to **"CSS World Razer NCC-1701-F"**
    - Apply modifier **"TNG2"** for -1 days
    - Apply modifier **"Enterprise-F"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - **None of the following:**
    - Country flag *"terran_empire"* is set
    - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterpriseF"*
    - Set ship flag *"legend_ship"*
    - Rename to **"USS Enterprise NCC-1701-F"**
    - Apply modifier **"TNG2"** for -1 days
    - Apply modifier **"Enterprise-F"** for -1 days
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
- Set country flag *"enterpriseF_comissioned"*

### Flags set

`enterpriseF_comissioned`, `flag_ship_owned`

## Triggered By (1)

Events that fire this event:

- [Odyssey-Class Command Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.163.md) (`STH_shipyards.163`) - via option 1 "Military Flagship"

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
- depth 8: [Odyssey-Class Command Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.163.md) (`STH_shipyards.163`)
- depth 9: [USS Enterprise NCC-1701-F Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.164.md) (`STH_shipyards.164`) <- **this event**

## Flags set by this event

`enterpriseF_comissioned`, `flag_ship_odyssey`, `flag_ship_owned`, `hero_ship`, `hero_ship_enterpriseF`, `legend_ship`, `military_ship_enterprise`, `preset_reg`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
