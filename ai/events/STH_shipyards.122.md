# USS Enterprise NCC-1701 Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.122`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.122](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.122)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Enterprise NCC-1701 Commissioned (text key `STH_shipyards.122.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTOSEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTOSEra.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The USS Enterprise (NCC-1701) was a 23rd century Federation Constitution-class starship operated by Starfleet. In the course of her career, the Enterprise became the most celebrated starship of her time.

In her forty years of service and discovery, through upgrades and at least two refits, she took part in numerous first contacts, military engagements, and time-travels. She achieved her most lasting fame through a five-year mission (2265-2270) under the command of Captain James T. Kirk.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Settings:**
  - Name: Enterprise
  - **Effect:**
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: ROOT -> Owner
    - Set fleet flag *"flag_ship_constitution"*
    - Remember this as target *"heroship_enterprise"*
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Flagship I
      - Graphical Culture: Root
      - **Effect:**
        - Set ship flag *"preset_reg"*
    - **Set Location:**
      - **Target:** event_target:utopia_planitia_planet
      - +10 Distance
      - +100 Angle
- **If the following is true:**
  - Country flag *"terran_empire"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterprise"*
    - Set ship flag *"legend_ship"*
    - Set ship flag *"military_ship_enterprise"*
    - Rename to **"USS Bismarck NCC-1705"**
    - Apply modifier **"TOS"** for -1 days
    - Apply modifier **"Enterprise"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterprise"*
    - Set ship flag *"legend_ship"*
    - Set ship flag *"military_ship_enterprise"*
    - Rename to **"CSS World Razer NCC-1701"**
    - Apply modifier **"TOS"** for -1 days
    - Apply modifier **"Enterprise"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - **None of these:**
    - Country flag *"terran_empire"* is set
    - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterprise"*
    - Set ship flag *"legend_ship"*
    - Set ship flag *"military_ship_enterprise"*
    - Rename to **"USS Enterprise NCC-1701"**
    - Apply modifier **"TOS"** for -1 days
    - Apply modifier **"Enterprise"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Sth Advanced Shipyard Finish Construction: **yes**
- Set country flag *"flag_ship_owned"*
- Set country flag *"enterprise_comissioned"*
- Set country flag *"military_enterpriseA_comissioned"*
- ***Behind the scenes:***
  - Trigger event [STH_hero_ship.60](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md) after 360 days

### Triggers events

- [`STH_hero_ship.60`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md)

### Flags set

`enterprise_comissioned`, `flag_ship_owned`, `military_enterpriseA_comissioned`

## Triggered By (1)

Events that fire this event:

- [Constitution-Class Cruiser](https://www.stnewhorizons.org/ai/events/STH_shipyards.120.md) (`STH_shipyards.120`) - via option 2 "Military Flagship"

## Triggers (1)

Events this event fires:

- [`STH_hero_ship.60`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.60.md) - from option 1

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
- depth 8: [Constitution-Class Cruiser](https://www.stnewhorizons.org/ai/events/STH_shipyards.120.md) (`STH_shipyards.120`)
- depth 9: [USS Enterprise NCC-1701 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.122.md) (`STH_shipyards.122`) <- **this event**

## Flags set by this event

`enterprise_comissioned`, `flag_ship_constitution`, `flag_ship_owned`, `hero_ship`, `hero_ship_enterprise`, `legend_ship`, `military_enterpriseA_comissioned`, `military_ship_enterprise`, `preset_reg`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
