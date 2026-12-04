# sth_voth_great_journey.23

- **Type:** Event
- **ID:** `sth_voth_great_journey.23`
- **Listed in:** [Events > sth_voth_great_journey](https://www.stnewhorizons.org/ai/events/groups/sth-voth-great-journey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.23](https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.23)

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

- Has origin **The Great Journey**
- Country flag *"sth_voth_hybrid_conversion_done"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "VOTH DEBUG: running hybrid static City Ship asteroid cleanup fallback"*
- **If the following is true:**
  - Target "sth voth hybrid spawn planet" exists
- **Then do:**
  - **Target "sth voth hybrid spawn planet":**
    - **If the following is true:**
      - Planet flag *"voth_city_ship"* is set OR Has Carrier Flag: Voth City Ship
    - **Then do:**
      - *Log: "VOTH DEBUG: directly converting saved static Voth City Ship body into asteroid"*
      - **If the following is true:**
        - Is a colony
      - **Then do:**
        - Remove All Buildings: **yes**
        - Remove All Districts: **yes**
        - Destroy Colony: **yes**
      - Change Pc: Class D (Asteroid)
      - **Randomly choose one of:**
        - **10:**
          - Rename to **"Hammond"**
        - **10:**
          - Rename to **"Tanarus Fragment"**
        - **10:**
          - Rename to **"Kelmor Rock"**
        - **10:**
          - Rename to **"Nareth Shard"**
        - **10:**
          - Rename to **"Dorus Minor"**
        - **10:**
          - Rename to **"Veklar Stone"**
        - **10:**
          - Rename to **"Hadros Remnant"**
        - **10:**
          - Rename to **"Saurian Drift"**
      - **If the following is true:**
        - Has active modifier **The City Ship**
      - **Then do:**
        - Remove modifier **"The City Ship"**
      - **If the following is true:**
        - Has active modifier **Stripped World**
      - **Then do:**
        - Remove modifier **"Stripped World"**
      - -100 Add Planet Devastation
      - Clear Deposits: **yes**
      - Remove planet flag *"voth_city_ship"*
      - Remove planet flag *"voth_starting_planets_added"*
      - Remove planet flag *"capital_starting_districts_added"*
      - Remove planet flag *"capital_starting_buildings_added"*
      - Remove planet flag *"sth_auto_migrate_colony_too_new"*
      - Remove planet flag *"homeworld"*
      - Remove Carrier Flag: Voth City Ship
      - Remove Carrier Flag: Voth Starting Planets Added
      - Remove Carrier Flag: Capital Starting Districts Added
      - Remove Carrier Flag: Capital Starting Buildings Added
      - Remove Carrier Flag: Sth Auto Migrate Colony Too New
      - Remove Carrier Flag: Homeworld
- **If the following is true:**
  - Target "sth voth hybrid spawn system" exists
- **Then do:**
  - **Target "sth voth hybrid spawn system":**
    - **Every System Planet:**
      - **Where:**
        - Planet flag *"voth_city_ship"* is set OR Has Carrier Flag: Voth City Ship
      - *Log: "VOTH DEBUG: system-scan converting leftover static Voth City Ship body into asteroid"*
      - **If the following is true:**
        - Is a colony
      - **Then do:**
        - Remove All Buildings: **yes**
        - Remove All Districts: **yes**
        - Destroy Colony: **yes**
      - Change Pc: Class D (Asteroid)
      - **Randomly choose one of:**
        - **10:**
          - Rename to **"Hammond"**
        - **10:**
          - Rename to **"Tanarus Fragment"**
        - **10:**
          - Rename to **"Kelmor Rock"**
        - **10:**
          - Rename to **"Nareth Shard"**
        - **10:**
          - Rename to **"Dorus Minor"**
        - **10:**
          - Rename to **"Veklar Stone"**
        - **10:**
          - Rename to **"Hadros Remnant"**
        - **10:**
          - Rename to **"Saurian Drift"**
      - **If the following is true:**
        - Has active modifier **The City Ship**
      - **Then do:**
        - Remove modifier **"The City Ship"**
      - **If the following is true:**
        - Has active modifier **Stripped World**
      - **Then do:**
        - Remove modifier **"Stripped World"**
      - -100 Add Planet Devastation
      - Clear Deposits: **yes**
      - Remove planet flag *"voth_city_ship"*
      - Remove planet flag *"voth_starting_planets_added"*
      - Remove planet flag *"capital_starting_districts_added"*
      - Remove planet flag *"capital_starting_buildings_added"*
      - Remove planet flag *"sth_auto_migrate_colony_too_new"*
      - Remove planet flag *"homeworld"*
      - Remove Carrier Flag: Voth City Ship
      - Remove Carrier Flag: Voth Starting Planets Added
      - Remove Carrier Flag: Capital Starting Districts Added
      - Remove Carrier Flag: Capital Starting Buildings Added
      - Remove Carrier Flag: Sth Auto Migrate Colony Too New
      - Remove Carrier Flag: Homeworld

## Triggered By (1)

Events that fire this event:

- [`sth_voth_great_journey.21`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.21.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 11: [`sth_voth_great_journey.21`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.21.md)
- depth 12: [`sth_voth_great_journey.23`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.23.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
