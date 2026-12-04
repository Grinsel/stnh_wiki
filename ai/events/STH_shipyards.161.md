# USS Enterprise NCC-1701-E Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.161`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.161](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.161)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Enterprise NCC-1701-E Commissioned (text key `STH_shipyards.161.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetTNG` ([image](https://www.stnewhorizons.org/pictures/starfleetTNG+Era.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

On stardate 49827.5, the Sovereign-class Enterprise-E, seen as the pinnacle of Starfleet ship design, was launched from San Francisco Fleet Yards, with Captain Jean-Luc Picard in command once more. Much of the crew of the Enterprise-D had been reassigned there, including almost the entire senior staff. The latest in a long line of vessels called Enterprise, the sixth ships distinguished herself straight away in the Battle of sector 001 and then later against both the Son'a and the deadly Reman Scimitar.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"fed_exploration_cruiser_sov_decom"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Settings:**
  - Name: Enterprise-E
  - **Effect:**
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: ROOT -> Owner
    - Set Fleet Stance: Passive
    - Set fleet flag *"flag_ship_sovereign"*
    - Remember this as target *"heroship_enterpriseE"*
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Exploratory Starship VI
      - Graphical Culture: Root
      - **Effect:**
        - Set ship flag *"preset_reg"*
        - Set ship flag *"science_ship_enterprise"*
    - **Set Location:**
      - **Target:** event_target:utopia_planitia_planet
      - +5 Distance
      - +100 Angle
- **If the following is true:**
  - Country flag *"terran_empire"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"flag_ship_sovereign"*
    - Set ship flag *"fed_hero_ship_sovereign"*
    - Set ship flag *"hero_ship"*
    - Rename to **"ISS Enterprise NCC-1701-E"**
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **Otherwise:**
  - **The newly created ship:**
    - Set ship flag *"flag_ship_sovereign"*
    - Set ship flag *"fed_hero_ship_sovereign"*
    - Set ship flag *"hero_ship"*
    - Rename to **"USS Enterprise NCC-1701-E"**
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
- Set country flag *"enterpriseE_comissioned"*

### Flags set

`enterpriseE_comissioned`, `flag_ship_owned`

## Triggered By (1)

Events that fire this event:

- [Sovereign-Class Assault Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.160.md) (`STH_shipyards.160`) - via option 1 "Science Flagship"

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
- depth 8: [Sovereign-Class Assault Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.160.md) (`STH_shipyards.160`)
- depth 9: [USS Enterprise NCC-1701-E Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.161.md) (`STH_shipyards.161`) <- **this event**

## Flags set by this event

`enterpriseE_comissioned`, `fed_hero_ship_sovereign`, `flag_ship_owned`, `flag_ship_sovereign`, `hero_ship`, `preset_reg`, `science_ship_enterprise`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
