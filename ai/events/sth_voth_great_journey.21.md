# sth_voth_great_journey.21

- **Type:** Event
- **ID:** `sth_voth_great_journey.21`
- **Listed in:** [Events > sth_voth_great_journey](https://www.stnewhorizons.org/ai/events/groups/sth-voth-great-journey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.21](https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_great_journey` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_voth_nomad_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Nomads Dlc: **yes**
- Has origin **The Great Journey**
- Is Nomadic: **yes**
- **None of the following:**
  - **For any owned ship where:**
    - Is Arkship Ship: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "VOTH DEBUG: clean hybrid recreation creating embarked Voth Arkship"*
- Add Appropriate Start Techs: **yes**
- **Owner Species:**
  - **Modify Species:**
    - Species: This
    - Ideal Planet Class: Arkship
- Give Voth Advanced Start Techs Effect: **yes**
- **Give Technology:**
  - Tech: Warp Travel
  - Message: **no**
- **Give Technology:**
  - Tech: Scientific Arkships
  - Message: **no**
- **Give Technology:**
  - Tech: Civilian Arkships
  - Message: **no**
- **Give Technology:**
  - Tech: Waystations
  - Message: **no**
- Ensure Voth Great Journey Arkship Tech Access Effect: **yes**
- Refresh Auto Generated Ship Designs: **yes**
- Gain Energy Credits +10000, Minerals +10000, Food +10000, Alloys +5000, Supplies +5000, Unity +5000, Influence +300, Trained Officers +2500, Dilithium +750
- **Create a new fleet:**
  - **Effect:**
    - Transfer ownership to: The previous scope
    - **If the following is true:**
      - Target "sth voth hybrid spawn planet" exists
    - **Then do:**
      - Set Location: Event Target:Sth Voth Hybrid Spawn Planet
    - **Otherwise:**
      - Set Location: Prev.Capital Scope
    - **Create a new ship:**
      - Create Colony: **no**
      - Name: City Ship
      - Random Existing Design: Civilian Arkship I
      - **Effect:**
        - Remember this as target *"embarking_arkship"*
        - Home Arkship Initial Setup: **yes**
        - Set Graphical Culture: Voth 01
        - Rename to **"City Ship"**
    - Rename to **"City Ship"**
    - Set fleet flag *"voth_city_ship_fleet"*
- **If the following is true:**
  - Target "embarking arkship" exists
  - Target "sth voth hybrid spawn planet" exists
- **Then do:**
  - **Target "embarking arkship":**
    - Set Graphical Culture: Voth 01
    - Rename to **"City Ship"**
    - **The fleet:**
      - Rename to **"City Ship"**
      - Set fleet flag *"voth_city_ship_fleet"*
  - Set country flag *"sth_voth_hybrid_pre_embark_ark_rebuild"*
  - **Target "sth voth hybrid spawn planet":**
    - Change Pc: Arkship
    - Sth Voth Great Journey Setup City Ship Colony Planet Scope: **yes**
    - **Repeat while:**
      - `count = 10`
      - **Where:**
        - Has district **Service District**
      - Remove District: Service District
    - **The star system:**
      - Remember this as target *"sth_voth_hybrid_spawn_system"*
      - **If the following is true:**
        - starbase exists
      - **Then do:**
        - **Starbase:**
          - Transfer ownership to: Target "voth theocracy"
      - **Otherwise:**
        - **Create Starbase:**
          - Size: Starbase (Level I)
          - Module: Shipyard
          - Owner: Event Target:Voth Theocracy
  - Remove country flag *"sth_voth_hybrid_pre_embark_ark_rebuild"*
  - **Embark Planet Effect:**
    - EMBARKING PLANET: Event Target:Sth Voth Hybrid Spawn Planet
    - NEW ARKSHIP: Event Target:Embarking Arkship
  - **Target "sth voth hybrid spawn planet":**
    - **If the following is true:**
      - Has active modifier **Stripped World**
    - **Then do:**
      - Remove modifier **"Stripped World"**
    - -100 Add Planet Devastation
  - *Log: "VOTH DEBUG: cleared hybrid Voth Arkship embark devastation"*
  - Set country flag *"sth_voth_gj_start_pops_done"*
  - *Log: "VOTH DEBUG: preserving transferred Voth City Ship pops for hybrid arkship"*
  - **If the following is true:**
    - Has Existing Ship Design: Logistic Ship
    - **None of the following:**
      - **For any owned ship where:**
        - Ship size is **Logistic Ship**
  - **Then do:**
    - **Create a new fleet:**
      - **Effect:**
        - Transfer ownership to: The previous scope
        - **Create a new ship:**
          - Name:
          - Random Existing Design: Logistic Ship
          - Graphical Culture: Voth 01
        - Set Fleet Stance: Evasive
        - **Set Location:**
          - **Target:** event_target:sth_voth_hybrid_spawn_planet
          - +10 Distance
          - +200 Angle
  - Trigger event [sth_voth_great_journey.23](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.23.md) after 1 days
  - *Log: "VOTH DEBUG: queued old static Voth City Ship body asteroid cleanup"*
  - *Log: "VOTH DEBUG: clean hybrid recreation embarked Voth City Ship colony"*
- **Otherwise:**
  - *Log: "VOTH DEBUG: clean hybrid recreation failed to find arkship or spawn colony for embark"*
- Ensure Voth Nomad Species Rights: **yes**
- Trigger event [sth_voth_great_journey.12](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.12.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`sth_voth_great_journey.12`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.12.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.23`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.23.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md)
- depth 11: [`sth_voth_great_journey.21`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.21.md) <- **this event**

## Flags set by this event

`sth_voth_gj_start_pops_done`, `sth_voth_hybrid_pre_embark_ark_rebuild`, `voth_city_ship_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
