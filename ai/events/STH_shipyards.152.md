# USS Enterprise NCC-1701-D Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.152`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.152](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.152)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Enterprise NCC-1701-D Commissioned (text key `STH_shipyards.152.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTNGEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTNGEra.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The legendary command of Captain Jean-Luc Picard, the Galaxy-class Enterprise-D, became famous for its seven-year mission in which it made more first contacts then any ship in Starfleet, perhaps rivaled only by the Enterprise of James T. Kirk. It was famously said that 'For five hundred years, every ship that has borne the name of the Enterprise has become a legend. This one is no different.' The fifth Federation starship to bear the name Enterprise, during its career, the Enterprise served as the Federation flagship and was in service from 2363 to 2371.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"fed_exploration_cruiser_gal_decom"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Settings:**
  - Name: Enterprise-D
  - **Effect:**
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: ROOT -> Owner
    - Set fleet flag *"flag_ship_galaxy"*
    - Remember this as target *"heroship_enterpriseD"*
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Flagship IV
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
    - Set ship flag *"hero_ship_enterpriseD"*
    - Set ship flag *"legend_ship"*
    - Rename to **"ISS Enterprise NCC-1701-D"**
    - Apply modifier **"TNG"** for -1 days
    - Apply modifier **"Enterprise-D"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterpriseD"*
    - Set ship flag *"legend_ship"*
    - Rename to **"CSS World Razer NCC-1701-D"**
    - Apply modifier **"TNG"** for -1 days
    - Apply modifier **"Enterprise-D"** for -1 days
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **If the following is true:**
  - **None of these:**
    - Country flag *"terran_empire"* is set
    - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"hero_ship_enterpriseD"*
    - Set ship flag *"legend_ship"*
    - Rename to **"USS Enterprise NCC-1701-D"**
    - Apply modifier **"TNG"** for -1 days
    - Apply modifier **"Enterprise-D"** for -1 days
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
- Set country flag *"enterpriseD_comissioned"*
- Set country flag *"military_enterpriseD_comissioned"*

### Flags set

`enterpriseD_comissioned`, `flag_ship_owned`, `military_enterpriseD_comissioned`

## Triggered By (1)

Events that fire this event:

- [Galaxy-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.150.md) (`STH_shipyards.150`) - via option 2 "Military Flagship"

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
- depth 8: [Galaxy-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.150.md) (`STH_shipyards.150`)
- depth 9: [USS Enterprise NCC-1701-D Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.152.md) (`STH_shipyards.152`) <- **this event**

## Flags set by this event

`enterpriseD_comissioned`, `flag_ship_galaxy`, `flag_ship_owned`, `hero_ship`, `hero_ship_enterpriseD`, `legend_ship`, `military_enterpriseD_comissioned`, `military_ship_enterprise`, `preset_reg`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
