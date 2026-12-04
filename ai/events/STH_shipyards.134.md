# USS Enterprise NCC-1701-A Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.134`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.134](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.134)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Enterprise NCC-1701-A Commissioned (text key `STH_shipyards.134.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTMPEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTMPEra.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The loss of the USS Enterprise was felt across the Federation, and the exploits of the ship have become famous tales among the Federation member worlds. As a result Starfleet agreed to continue the legacy with the commissioning of the next Ship to carry on the name and to boldly go...

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"fed_exploration_cruiser_exc_decom"* is set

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
    - Set fleet flag *"flag_ship_constitutionA"*
    - Remember this as target *"heroship_enterpriseA"*
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Exploratory Starship II
      - Graphical Culture: Root
    - **Set Location:**
      - **Target:** event_target:utopia_planitia_planet
      - +10 Distance
      - +100 Angle
- **If the following is true:**
  - Country flag *"terran_empire"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"flag_ship_constitutionA"*
    - Set ship flag *"hero_ship"*
    - Set ship flag *"science_ship_enterprise"*
    - Rename to **"ISS Enterprise NCC-1701-A"**
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"flag_ship_constitutionA"*
    - Set ship flag *"hero_ship"*
    - Set ship flag *"science_ship_enterprise"*
    - Rename to **"CSS WorldRazer NCC-1701-A"**
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **Otherwise:**
  - **The newly created ship:**
    - Set ship flag *"flag_ship_constitutionA"*
    - Set ship flag *"hero_ship"*
    - Set ship flag *"science_ship_enterprise"*
    - Rename to **"USS Enterprise NCC-1701-A"**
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
- Set country flag *"enterpriseA_comissioned"*

### Flags set

`enterpriseA_comissioned`, `flag_ship_owned`

## Triggered By (1)

Events that fire this event:

- [Constitution II-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.133.md) (`STH_shipyards.133`) - via option 1 "Science Flagship"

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
- depth 8: [Constitution II-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.133.md) (`STH_shipyards.133`)
- depth 9: [USS Enterprise NCC-1701-A Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.134.md) (`STH_shipyards.134`) <- **this event**

## Flags set by this event

`enterpriseA_comissioned`, `flag_ship_constitutionA`, `flag_ship_owned`, `hero_ship`, `science_ship_enterprise`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
