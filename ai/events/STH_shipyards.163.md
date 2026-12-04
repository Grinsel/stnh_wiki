# Odyssey-Class Command Crusier

- **Type:** Event
- **ID:** `STH_shipyards.163`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.163](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.163)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** Odyssey-Class Command Crusier (text key `STH_shipyards.163.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

The most advanced design to come from the engineers at Utopia Planitia fleet yards, the Odyssey offers a mobile command centre, exploration hub and mobile fortress to allow Starfleet to resume its exploratory mission further than ever before. The Odyssey class makes the final frontier seem that much closer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"flag_ship_odyssey"* is set
  - **The owner:**
    - Set country flag *"exc_science_NO"* (3 days)
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"hero_ship_enterpriseF"* is set
  - **The owner:**
    - Set country flag *"exc_military_NO"* (3 days)

## Options (2)

1. Military Flagship
2. Back.

## Option 1 of 2: Military Flagship

Button text key: `STH_military_flagship`

### Requires

The option can only be picked if:

- No existing Odyssey Class Hero Ships.
- **None of these:**
  - Country flag *"con_military_NO"* is set
  - Country flag *"naval_shipyards_constructing"* is set
  - Country flag *"enterprise_building"* is set
  - Country flag *"enterpriseF_comissioned"* is set
  - **For any owned ship where:**
    - Ship flag *"flag_ship_constitution"* is set
  - **For any owned ship where:**
    - Ship flag *"flag_ship_excelsior"* is set
  - **For any owned ship where:**
    - Ship flag *"flag_ship_ambassador"* is set
  - **For any owned ship where:**
    - Ship flag *"fed_hero_ship_galaxy"* is set
  - **For any owned ship where:**
    - Ship flag *"fed_hero_ship_sovereign"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseB"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseC"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseD"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseE"* is set
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseF"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 3000
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 1500
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 800
  - **Resource Stockpile Compare:**
    - Resource: Tallonian Crystal
    - Value: at least 80
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 80
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 100
  - **Resource Stockpile Compare:**
    - Resource: Trellium-D
    - Value: at least 2

### Effects

- Trigger event [STH_shipyards.164](https://www.stnewhorizons.org/ai/events/STH_shipyards.164.md) after 450 days
- Gain Alloys -3000, Trained Officers -1500, Dilithium +800, Tallonian Crystal +80, Kemocite +80, Topaline +100, Trellium-D +1
- Set country flag *"fed_exploration_cruiser_sov_decom"*
- Set country flag *"flag_ship_owned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +451 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"enterprise_building"* (455 days)

### Triggers events

- [USS Enterprise NCC-1701-F Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.164.md) (`STH_shipyards.164`)

### Flags set

`enterprise_building`, `fed_exploration_cruiser_sov_decom`, `flag_ship_owned`

## Option 2 of 2: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_shipyards.10](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)

## Triggered By (1)

Events that fire this event:

- [Flagship Designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md) (`STH_shipyards.100`) - via option 8 "Odyssey-Class."

## Triggers (2)

Events this event fires:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - from option 2
- [USS Enterprise NCC-1701-F Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.164.md) (`STH_shipyards.164`) - from option 1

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
- depth 8: [Odyssey-Class Command Crusier](https://www.stnewhorizons.org/ai/events/STH_shipyards.163.md) (`STH_shipyards.163`) <- **this event**

## Flags set by this event

`enterprise_building`, `exc_military_NO`, `exc_science_NO`, `fed_exploration_cruiser_sov_decom`, `flag_ship_owned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
