# To Boldly Go...

- **Type:** Event
- **ID:** `STH_shipyards.170`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.170](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.170)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** To Boldly Go... (text key `STH_shipyards.170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_naval_shipyards_events.txt`

## Description

As Starfleet looks to the future to secure its legacy, the time has come for a new ship to embody the spirit of the Final Frontier and to boldly go.

Starfleet corp of Engineers has recommended three potential designs to service as the new Enterprise-G.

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

## Options (4)

1. The Constitution III.
2. The Excalibur Class.
3. The Polaris Class.
4. Back.

## Option 1 of 4: The Constitution III.

Button text key: `STH_shipyards.170.a`

### Requires

The option can only be picked if:

- No existing Odyssey Class Hero Ships.
- Country flag *"enterpriseF_comissioned"* is set
- **None of these:**
  - Country flag *"con_military_NO"* is set
  - Country flag *"naval_shipyards_constructing"* is set
  - Country flag *"enterprise_building"* is set
  - Country flag *"enterpriseG_comissioned"* is set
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
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseG"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 2750
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 900
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 800
  - **Resource Stockpile Compare:**
    - Resource: Tallonian Crystal
    - Value: at least 60
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 70
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 80
  - **Resource Stockpile Compare:**
    - Resource: Trellium-D
    - Value: at least 1

### Effects

- Trigger event [STH_shipyards.171](https://www.stnewhorizons.org/ai/events/STH_shipyards.171.md) after 450 days
- Gain Alloys -2750, Trained Officers -900, Dilithium +800, Tallonian Crystal +60, Kemocite +70, Topaline +80, Trellium-D +1
- Set country flag *"fed_exploration_cruiser_ody_decom"*
- Set country flag *"enterprise_g_neo_connie"*
- Remove country flag *"enterprise_g_excalibur"*
- Set country flag *"flag_ship_owned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +451 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"enterprise_building"* (455 days)

### Triggers events

- [USS Enterprise NCC-1701-G Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.171.md) (`STH_shipyards.171`)

### Flags set

`enterprise_building`, `enterprise_g_neo_connie`, `fed_exploration_cruiser_ody_decom`, `flag_ship_owned`

## Option 2 of 4: The Excalibur Class.

Button text key: `STH_shipyards.170.b`

### Requires

The option can only be picked if:

- Has researched **Typhon Class Carrier**
- Country flag *"enterpriseF_comissioned"* is set
- **None of these:**
  - Country flag *"con_military_NO"* is set
  - Country flag *"naval_shipyards_constructing"* is set
  - Country flag *"enterprise_building"* is set
  - Country flag *"enterpriseG_comissioned"* is set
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
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseG"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 3500
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 1600
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 880
  - **Resource Stockpile Compare:**
    - Resource: Tallonian Crystal
    - Value: at least 80
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 80
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 102
  - **Resource Stockpile Compare:**
    - Resource: Trellium-D
    - Value: at least 2

### Effects

- Trigger event [STH_shipyards.172](https://www.stnewhorizons.org/ai/events/STH_shipyards.172.md) after 450 days
- Gain Alloys -3500, Trained Officers -1600, Dilithium +880, Tallonian Crystal +80, Kemocite +70, Topaline +102, Trellium-D +2
- Set country flag *"fed_exploration_cruiser_ody_decom"*
- Set country flag *"enterprise_g_excalibur"*
- Remove country flag *"enterprise_g_neo_connie"*
- Set country flag *"flag_ship_owned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +451 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"enterprise_building"* (455 days)

### Triggers events

- [USS Enterprise NCC-1701-G Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.172.md) (`STH_shipyards.172`)

### Flags set

`enterprise_building`, `enterprise_g_excalibur`, `fed_exploration_cruiser_ody_decom`, `flag_ship_owned`

## Option 3 of 4: The Polaris Class.

Button text key: `STH_shipyards.170.c`

### Requires

The option can only be picked if:

- Has researched **Typhon Class Carrier**
- Country flag *"enterpriseF_comissioned"* is set
- **None of these:**
  - Country flag *"con_military_NO"* is set
  - Country flag *"naval_shipyards_constructing"* is set
  - Country flag *"enterprise_building"* is set
  - Country flag *"enterpriseG_comissioned"* is set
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
  - **For any owned ship where:**
    - Ship flag *"hero_ship_enterpriseG"* is set
- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 3200
  - **Resource Stockpile Compare:**
    - Resource: Trained Officers
    - Value: at least 1550
  - **Resource Stockpile Compare:**
    - Resource: Dilithium
    - Value: at least 880
  - **Resource Stockpile Compare:**
    - Resource: Tallonian Crystal
    - Value: at least 90
  - **Resource Stockpile Compare:**
    - Resource: Kemocite
    - Value: at least 70
  - **Resource Stockpile Compare:**
    - Resource: Topaline
    - Value: at least 110
  - **Resource Stockpile Compare:**
    - Resource: Trellium-D
    - Value: at least 1

### Effects

- Trigger event [STH_shipyards.173](https://www.stnewhorizons.org/ai/events/STH_shipyards.173.md) after 450 days
- Gain Alloys -3200, Trained Officers -1550, Dilithium +880, Tallonian Crystal +90, Kemocite +70, Topaline +110, Trellium-D +1
- Set country flag *"fed_exploration_cruiser_ody_decom"*
- Remove country flag *"enterprise_g_neo_connie"*
- Remove country flag *"enterprise_g_excalibur"*
- Set country flag *"flag_ship_owned"*
- **Sth Advanced Shipyard Begin Construction:**
  - +451 days
- Remove country flag *"naval_shipyards_diplomacy_engaged"*
- Set country flag *"enterprise_building"* (455 days)

### Triggers events

- [USS Enterprise NCC-1701-G Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.173.md) (`STH_shipyards.173`)

### Flags set

`enterprise_building`, `fed_exploration_cruiser_ody_decom`, `flag_ship_owned`

## Option 4 of 4: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_shipyards.10](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md)
  - Remove country flag *"naval_shipyards_diplomacy_engaged"*

### Triggers events

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)

## Triggered By (1)

Events that fire this event:

- [Flagship Designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.100.md) (`STH_shipyards.100`) - via option 9 "The Enterprise-G."

## Triggers (4)

Events this event fires:

- [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`) - from option 4
- [USS Enterprise NCC-1701-G Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.171.md) (`STH_shipyards.171`) - from option 1
- [USS Enterprise NCC-1701-G Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.172.md) (`STH_shipyards.172`) - from option 2
- [USS Enterprise NCC-1701-G Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.173.md) (`STH_shipyards.173`) - from option 3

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
- depth 8: [To Boldly Go...](https://www.stnewhorizons.org/ai/events/STH_shipyards.170.md) (`STH_shipyards.170`) <- **this event**

## Flags set by this event

`enterprise_building`, `enterprise_g_excalibur`, `enterprise_g_neo_connie`, `exc_military_NO`, `exc_science_NO`, `fed_exploration_cruiser_ody_decom`, `flag_ship_owned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
