# sth_voth_great_journey.19

- **Type:** Event
- **ID:** `sth_voth_great_journey.19`
- **Listed in:** [Events > sth_voth_great_journey](https://www.stnewhorizons.org/ai/events/groups/sth-voth-great-journey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.19](https://www.stnewhorizons.org/events.html?namespace=sth_voth_great_journey&selectedEvent=sth_voth_great_journey.19)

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
- **None of the following:**
  - **For any country where:**
    - Country flag *"sth_voth_hybrid_conversion_done"* is set
- **None of the following:**
  - **For any country where:**
    - Has origin **The Great Journey**
- **Any one of:**
  - **For any country where:**
    - Country flag *"voth_theocracy"* is set
  - **Any Galaxy Planet:**
    - Planet flag *"voth_city_ship"* is set OR Has Carrier Flag: Voth City Ship
    - **Not:** The owner exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "VOTH DEBUG: attempting to launch hybrid Voth conversion from sth_start.1001"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"voth_theocracy"* is set
    - Is Nomadic: **no**
    - **Not:** Has origin **The Great Journey**
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"voth_theocracy"* is set
      - Is Nomadic: **no**
      - **Not:** Has origin **The Great Journey**
    - Remember this as target *"sth_voth_hybrid_old_country"*
    - **The capital planet:**
      - Remember this as target *"sth_voth_hybrid_spawn_planet"*
- **If the following is true:**
  - **Not:** Target "sth voth hybrid spawn planet" exists
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Planet flag *"voth_city_ship"* is set OR Has Carrier Flag: Voth City Ship
      - **Not:** The owner exists
    - Remember this as target *"sth_voth_hybrid_spawn_planet"*
- **If the following is true:**
  - Target "sth voth hybrid spawn planet" exists
- **Then do:**
  - **Target "sth voth hybrid spawn planet":**
    - **Create a new species:**
      - Name: Voth
      - Class: Saurian
      - Portrait: Voth
      - Homeworld: THIS
      - Namelist: Voth
      - **Traits:**
        - Trait: Reptilian
        - Trait: Venerable
        - Trait: Natural Physicists
        - Trait: Orthodox
        - Trait: Sedentary
        - Ideal Planet Class: Arkship
    - **Create a new country:**
      - Name: Voth Theocracy
      - Type: Fail text
      - Ignore Initial Colony Error: **yes**
      - **Civics:**
        - Civic: Circle of Elders
        - Civic: Distant Origins
        - Civic: Sleeping Giants
      - Authority: Oligarchic
      - Origin: The Great Journey
      - Name List: Voth
      - **Ethos:**
        - Ethic: Fanatic Spiritualist
        - Ethic: Xenophobe
      - Species: Last Created Species
      - **Flag:**
        - **Icon:**
          - Category: Trek
          - File: Voth.Dds
        - **Background:**
          - Category: Backgrounds
          - File: Circle.Dds
        - **Colors:**
          - customcolor343
          - customcolor1942
          - null
          - null
      - **Effect:**
        - Set Graphical Culture: Voth 01
        - Set City Graphical Culture: Reptilian 01
        - Set country flag *"voth_theocracy"*
        - Set country flag *"custom_start_screen"*
        - Set country flag *"generic_ent"*
        - Set country flag *"delta_empire"*
        - Set country flag *"init_spawned"*
        - Set country flag *"first_alien_life"*
        - Set country flag *"first_contact_event"*
        - Set country flag *"is_stnh_fallen_empire"*
        - Set country flag *"stnh_sleeping_giant"*
        - Set country flag *"voth_theocracy_nomad"*
        - Set country flag *"sth_voth_hybrid_conversion_done"*
        - Set country flag *"sth_medium_galaxy"*
        - Set country flag *"significant_power"*
        - Remember this globally as target *"voth_theocracy"*
        - Add Global Ship Design: NAME FE Starbase
    - Transfer ownership to: Target "voth theocracy"
    - Set Capital: **yes**
    - Apply modifier **"The City Ship"** for -1 days
    - Clear Deposits: **yes**
    - Add deposit: **Bridge**
    - Add deposit: **Hangar Bay**
    - Add deposit: **Shield Generators**
    - Add deposit: **Ship Central Reactor**
    - Add deposit: **Onboard Lab**
    - Add deposit: **Onboard Industrial Replicator**
    - Add deposit: **Residential District**
    - Add deposit: **Storage Bay**
    - Add deposit: **Deck 1 Park**
    - **Generate Starting Pops:**
      - +6000 Pops Species 1
      - Pops Ethic 1: Spiritualist
    - Generate Voth Start Buildings: **yes**
    - Set Carrier Flag: Voth City Ship
    - Set planet flag *"voth_city_ship"*
    - Set Carrier Flag: Voth Starting Planets Added
    - Set planet flag *"voth_starting_planets_added"*
    - Rename to **"City Ship"**
    - **The owner:**
      - Remember this globally as target *"voth_theocracy"*
      - Add Appropriate Start Techs: **yes**
      - **Owner Species:**
        - Set Species Homeworld: Prevprev
        - **Modify Species:**
          - Species: This
          - Ideal Planet Class: Arkship
    - **Target "voth theocracy":**
      - Set Graphical Culture: Voth 01
      - **Set Country As Nomad Effect:**
        - IS NOMAD: **yes**
      - Set Resource Converter: Nomadic Operational Reserves
      - Trigger event [nomads.25](https://www.stnewhorizons.org/ai/events/nomads.25.md)
      - Trigger event [sth_voth_great_journey.21](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.21.md)
      - Trigger event [sth_voth_great_journey.1](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.1.md) after 1 days
      - Trigger event [sth_voth_great_journey.10](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.10.md) after 2 days
      - Trigger event [sth_voth_great_journey.12](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.12.md) after 3 days
      - Trigger event [sth_voth_great_journey.13](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.13.md) after 90 days
    - *Log: "VOTH DEBUG: hybrid launcher created clean Great Journey Voth country"*
- **If the following is true:**
  - Target "sth voth hybrid old country" exists
- **Then do:**
  - **Target "sth voth hybrid old country":**
    - **Every Owned Starbase:**
      - Transfer ownership to: Target "voth theocracy"
    - *Log: "VOTH DEBUG: transferred old Voth starbase to hybrid Great Journey country"*
    - *Log: "VOTH DEBUG: destroying old non-nomad Voth shell after clean hybrid recreation"*
    - Destroy country: yes

## Triggered By (1)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 2 "Hybrid Voth Start."

## Triggers (6)

Events this event fires:

- [`nomads.25`](https://www.stnewhorizons.org/ai/events/nomads.25.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.1`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.1.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.10`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.10.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.12`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.12.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.13`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.13.md) - from the event's own effects (not a specific option)
- [`sth_voth_great_journey.21`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.21.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 10: [`sth_voth_great_journey.19`](https://www.stnewhorizons.org/ai/events/sth_voth_great_journey.19.md) <- **this event**

## Flags set by this event

`custom_start_screen`, `delta_empire`, `first_alien_life`, `first_contact_event`, `generic_ent`, `init_spawned`, `is_stnh_fallen_empire`, `significant_power`, `sth_medium_galaxy`, `sth_voth_hybrid_conversion_done`, `stnh_sleeping_giant`, `voth_city_ship`, `voth_starting_planets_added`, `voth_theocracy`, `voth_theocracy_nomad`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
