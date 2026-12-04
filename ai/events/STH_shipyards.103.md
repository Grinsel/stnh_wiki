# NX-06 Endeavour Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.103`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.103](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** NX-06 Endeavour Commissioned (text key `STH_shipyards.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nx01` ([image](https://www.stnewhorizons.org/pictures/nx01.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

Endeavour was constructed at Utopia Planitia Fleet Yards, and was completed on June 2, 2156, four months after the Atlantis (NX-05), and became the test bed for a number of early federation technologies as the fledgling Federation formed. The Endeavour had several computer software improvements that allowed it more protection against attempts by the Romulans to remotely take over the ship and later reportedly became the flagship of Admiral Archer.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"fed_hero_ship_nx_decom"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Settings:**
  - Name: NX-Class
  - **Effect:**
    - +900 Set Aggro Range
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: ROOT -> Owner
    - Set fleet flag *"hero_ship"*
    - Remember this as target *"nx_class_explorer"*
    - **Create a new ship:**
      - Name: Endeavour NX-06
      - Random Existing Design: Explorer
      - Graphical Culture: Root
    - **Set Location:**
      - **Target:** event_target:utopia_planitia_planet
      - +10 Distance
      - +100 Angle
- **The newly created ship:**
  - Set ship flag *"hero_ship_endeavourNX"*
  - Apply modifier **"Dedicated Named Vessel"** for -1 days

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Sth Advanced Shipyard Finish Construction: **yes**
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"columbiaNX_built"*

### Flags set

`columbiaNX_built`

## Triggered By (1)

Events that fire this event:

- [NX-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.101.md) (`STH_shipyards.101`) - via option 2 "NX-06 Endeavour."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [NX-Class Explorer](https://www.stnewhorizons.org/ai/events/STH_shipyards.101.md) (`STH_shipyards.101`)
- depth 8: [NX-06 Endeavour Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.103.md) (`STH_shipyards.103`) <- **this event**

## Flags set by this event

`columbiaNX_built`, `hero_ship`, `hero_ship_endeavourNX`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
