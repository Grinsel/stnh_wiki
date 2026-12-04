# USS Enterprise NCC-1701 Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.121`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.121](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Enterprise NCC-1701 Commissioned (text key `STH_shipyards.121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTOSEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTOSEra.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The USS Enterprise (NCC-1701) was a 23rd century Federation Constitution-class starship operated by Starfleet. In the course of her career, the Enterprise became the most celebrated starship of her time.

In her forty years of service and discovery, through upgrades and at least two refits, she took part in numerous first contacts, military engagements, and time-travels. She achieved her most lasting fame through a five-year mission (2265-2270) under the command of Captain James T. Kirk.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"fed_exploration_cruiser_con_decom"* is set
  - Country flag *"enterpriseA_comissioned"* is set
  - Country flag *"enterpriseB_comissioned"* is set
  - Country flag *"enterpriseC_comissioned"* is set
  - Country flag *"enterpriseD_comissioned"* is set
  - Country flag *"enterpriseE_comissioned"* is set
  - Country flag *"drydock_fed_hero_ship_constitution"* is set
  - **For any owned ship where:**
    - Ship flag *"flag_ship_constitution"* is set
  - **For any owned ship where:**
    - Ship flag *"flag_ship_excelsior"* is set
  - **For any owned ship where:**
    - Ship flag *"flag_ship_ambassador"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterprise"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseA"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseB"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseC"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseD"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseE"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Settings:**
  - Name: Enterprise
  - **Effect:**
    - +900 Set Aggro Range
    - Set Fleet Stance: Passive
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: ROOT -> Owner
    - Set fleet flag *"flag_ship_constitution"*
    - Remember this as target *"heroship_enterprise"*
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Exploratory Starship II
      - Graphical Culture: Root
    - **Set Location:**
      - **Target:** event_target:utopia_planitia_planet
      - +10 Distance
      - +100 Angle
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"flag_ship_constitution"*
    - Set ship flag *"hero_ship"*
    - Set ship flag *"science_ship_enterprise"*
    - Rename to **"USS Enterprise NCC-1701"**
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **Otherwise:**
  - **The newly created ship:**
    - Set ship flag *"flag_ship_constitution"*
    - Set ship flag *"hero_ship"*
    - Set ship flag *"science_ship_enterprise"*
    - Rename to **"ISS Bismarck NCC-1701"**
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
- Set country flag *"enterprise_comissioned"*

### Flags set

`enterprise_comissioned`, `flag_ship_owned`

## Triggered By (1)

Events that fire this event:

- [Constitution-Class Cruiser](https://www.stnewhorizons.org/ai/events/STH_shipyards.120.md) (`STH_shipyards.120`) - via option 1 "Science Flagship"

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
- depth 9: [USS Enterprise NCC-1701 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.121.md) (`STH_shipyards.121`) <- **this event**

## Flags set by this event

`enterprise_comissioned`, `flag_ship_constitution`, `flag_ship_owned`, `hero_ship`, `science_ship_enterprise`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
