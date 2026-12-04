# USS Enterprise NCC-1701-C Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.142`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.142](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.142)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Enterprise NCC-1701-C Commissioned (text key `STH_shipyards.142.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_enterpriseC` ([image](https://www.stnewhorizons.org/pictures/enterpriseC.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The Enterprise-C will go down in history for one famous act of heroism, an act that would prevent countless deaths in a war that never came to pass. While under the command of Captain Rachel Garrett, this Ambassador-class ship responded to a distress call from a Klingon colony on Narendra III, which was under attack by four Romulan warbirds. The Enterprise responded to the attack, and despite being destroyed there, defended it long enough to impress the Klingon High Council; this act of bravery in combat was seen as extremely honorable, thus securing a treaty between the Klingon Empire and the Federation.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"fed_exploration_cruiser_amb_decom"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Settings:**
  - Name: Enterprise-C
  - **Effect:**
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: ROOT -> Owner
    - Set fleet flag *"flag_ship_ambassador"*
    - Remember this as target *"heroship_enterpriseC"*
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Flagship III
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
    - Set ship flag *"hero_ship_enterpriseC"*
    - Set ship flag *"legend_ship"*
    - Rename to **"ISS Enterprise NCC-1701-C"**
    - Apply modifier **"TMP"** for -1 days
    - Apply modifier **"Enterprise-C"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterpriseC"*
    - Set ship flag *"legend_ship"*
    - Rename to **"CSS World Razer NCC-1701-C"**
    - Apply modifier **"TMP"** for -1 days
    - Apply modifier **"Enterprise-C"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - **None of these:**
    - Country flag *"terran_empire"* is set
    - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterpriseC"*
    - Set ship flag *"legend_ship"*
    - Rename to **"USS Enterprise NCC-1701-C"**
    - Apply modifier **"TMP"** for -1 days
    - Apply modifier **"Enterprise-C"** for -1 days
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
- Set country flag *"enterpriseC_comissioned"*
- Set country flag *"military_enterpriseC_comissioned"*

### Flags set

`enterpriseC_comissioned`, `flag_ship_owned`, `military_enterpriseC_comissioned`

## Triggered By (1)

Events that fire this event:

- [Ambassador-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.140.md) (`STH_shipyards.140`) - via option 2 "Military Flagship"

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
- depth 8: [Ambassador-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.140.md) (`STH_shipyards.140`)
- depth 9: [USS Enterprise NCC-1701-C Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.142.md) (`STH_shipyards.142`) <- **this event**

## Flags set by this event

`enterpriseC_comissioned`, `flag_ship_ambassador`, `flag_ship_owned`, `hero_ship`, `hero_ship_enterpriseC`, `legend_ship`, `military_enterpriseC_comissioned`, `military_ship_enterprise`, `preset_reg`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
