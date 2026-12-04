# USS Enterprise NCC-1701-B Commissioned

- **Type:** Event
- **ID:** `STH_shipyards.131`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.131](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.131)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** USS Enterprise NCC-1701-B Commissioned (text key `STH_shipyards.131.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_enterpriseB` ([image](https://www.stnewhorizons.org/pictures/enterpriseB.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

On stardate 9715.5, in the year 2293, the Enterprise-B was commissioned. Soon thereafter, the starship was launched under the command of Captain John Harriman from a drydock orbiting Earth. The ship was christened with a bottle of Dom Pérignon, vintage 2265. Honoured guests aboard for the ship's maiden voyage included three legendary captains of previous Enterprise fame.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"fed_exploration_cruiser_exc_decom"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create a new fleet:**
  - **Settings:**
  - Name: Enterprise-B
  - **Effect:**
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: ROOT -> Owner
    - Set Fleet Stance: Passive
    - Set fleet flag *"flag_ship_excelsior"*
    - Remember this as target *"heroship_enterpriseB"*
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Exploratory Starship III
      - Graphical Culture: Root
    - **Set Location:**
      - **Target:** event_target:utopia_planitia_planet
      - +5 Distance
      - +100 Angle
- **If the following is true:**
  - Country flag *"terran_empire"* is set
- **Then do:**
  - **The newly created ship:**
    - Set ship flag *"flag_ship_excelsior"*
    - Set ship flag *"hero_ship"*
    - Set ship flag *"science_ship_enterprise"*
    - Rename to **"ISS Enterprise NCC-1701-B"**
  - **The newly created fleet:**
    - Set fleet flag *"hero_ship"*
- **Otherwise:**
  - **The newly created ship:**
    - Set ship flag *"flag_ship_excelsior"*
    - Set ship flag *"hero_ship"*
    - Set ship flag *"science_ship_enterprise"*
    - Rename to **"USS Enterprise NCC-1701-B"**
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
- Set country flag *"enterpriseB_comissioned"*

### Flags set

`enterpriseB_comissioned`, `flag_ship_owned`

## Triggered By (2)

Events that fire this event:

- [Excelsior-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.130.md) (`STH_shipyards.130`) - via option 1 "Science Flagship"
- [The Enterprise-B](https://www.stnewhorizons.org/ai/events/STH_tng.50.md) (`STH_tng.50`) - via option 2 "Science Flagship."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Enterprise-B](https://www.stnewhorizons.org/ai/events/STH_tng.50.md) (`STH_tng.50`)
- depth 5: [USS Enterprise NCC-1701-B Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.131.md) (`STH_shipyards.131`) <- **this event**

## Flags set by this event

`enterpriseB_comissioned`, `flag_ship_excelsior`, `flag_ship_owned`, `hero_ship`, `science_ship_enterprise`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
