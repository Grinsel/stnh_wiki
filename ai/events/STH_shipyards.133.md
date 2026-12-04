# Constitution II-Class Starship

- **Type:** Event
- **ID:** `STH_shipyards.133`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.133](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.133)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Constitution II-Class Starship (text key `STH_shipyards.133.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The Constitution II-Class, sometimes referred to as the Enterprise-Class was a major overhaul of the beloved Constitution Class and produced an almost totally new vessel, replacing virtually every major system and bringing Starfleet into a new era. Starfleet then began a program of refitting its existing Constitutions to this new design, whilst rolling out new mark II vessels in parallel.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"flag_ship_excelsior"* is set
  - **The owner:**
    - Set country flag *"exc_science_NO"* (3 days)
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"hero_ship_enterpriseA"* is set
  - **The owner:**
    - Set country flag *"exc_military_NO"* (3 days)

## Options (3)

1. Science Flagship
2. Military Flagship
3. Back.

## Option 1 of 3: Science Flagship

Button text key: `STH_science_flagship`

### Requires

The option can only be picked if:

- **None of these:**
  - Country flag *"con_science_NO"* is set
  - Country flag *"naval_shipyards_constructing"* is set
  - Country flag *"fed_exploration_cruiser_cona_decom"* is set
  - Country flag *"enterpriseA_comissioned"* is set
  - Country flag *"enterpriseB_comissioned"* is set
  - Country flag *"enterpriseC_comissioned"* is set
  - Country flag *"enterpriseD_comissioned"* is set
  - Country flag *"enterpriseE_comissioned"* is set
  - Country flag *"enterprise_building"* is set
  - Country flag *"drydock_fed_hero_ship_constitution"* is set
  - **For any owned ship where:**
    - Ship flag *"flag_ship_constitution"* is set
  - **For any owned ship where:**
    - Ship flag *"flag_ship_constitutionA"* is set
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
- **The owner:**
  - Country flag *"enterprise_comissioned"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 750
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 150
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 70
  - **Resource Stockpile Compare:**
    - Resource: Tallonian Crystal
    - Value: at least 5
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 10
  - **Resource Stockpile Compare:**
    - Resource: Magnesite
    - Value: at least 5

### Effects

- Trigger event [STH_shipyards.134](https://www.stnewhorizons.org/ai/events/STH_shipyards.134.md) after 250 days
- Large Fixed Alloys Reward: **yes**
- Set country flag *"fed_hero_ship_nx_decom"*
- Set country flag *"flag_ship_owned"*
- Set country flag *"enterprise_building"* (250 days)
- **Sth Advanced Shipyard Begin Construction:**
  - +251 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [USS Enterprise NCC-1701-A Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.134.md) (`STH_shipyards.134`)

### Flags set

`enterprise_building`, `fed_hero_ship_nx_decom`, `flag_ship_owned`

## Option 2 of 3: Military Flagship

Button text key: `STH_military_flagship`

### Requires

The option can only be picked if:

- No existing Constitution Class Hero Ships.
- Has researched **The Grand Experiment**
- **None of these:**
  - Country flag *"con_military_NO"* is set
  - Country flag *"naval_shipyards_constructing"* is set
  - Country flag *"fed_exploration_cruiser_cona_decom"* is set
  - Country flag *"drydock_fed_heavy_cruiser_constitution"* is set
  - Country flag *"enterprise_building"* is set
  - **For any owned ship where:**
    - Ship flag *"flag_ship_constitution"* is set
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
- **The owner:**
  - Country flag *"enterprise_comissioned"* is set
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 750
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 100

### Effects

- Trigger event [STH_shipyards.135](https://www.stnewhorizons.org/ai/events/STH_shipyards.135.md) after 270 days
- Gain Alloys -750, Trained Officers -100
- Set country flag *"fed_hero_ship_nx_decom"*
- Set country flag *"flag_ship_owned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +271 days
- Set country flag *"enterprise_building"* (270 days)
- Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [USS Enterprise NCC-1701-A Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.135.md) (`STH_shipyards.135`)

### Flags set

`enterprise_building`, `fed_hero_ship_nx_decom`, `flag_ship_owned`

## Option 3 of 3: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_shipyards.10](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*
  - Set country flag *"flag_ship_owned"*

### Triggers events

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)

### Flags set

`flag_ship_owned`

## Triggered By (1)

Events that fire this event:

- [Flagship Designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md) (`STH_shipyards.100`) - via option 3 "Constitution II-Class."

## Triggers (3)

Events this event fires:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - from option 3
- [USS Enterprise NCC-1701-A Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.134.md) (`STH_shipyards.134`) - from option 1
- [USS Enterprise NCC-1701-A Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.135.md) (`STH_shipyards.135`) - from option 2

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
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Constitution II-Class Starship](https://www.stnewhorizons.org/ai/events/STH_shipyards.133.md) (`STH_shipyards.133`) <- **this event**

## Flags set by this event

`enterprise_building`, `exc_military_NO`, `exc_science_NO`, `fed_hero_ship_nx_decom`, `flag_ship_owned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
