# STH_fix.272

- **Type:** Event
- **ID:** `STH_fix.272`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.272](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.272)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"sth_orion_free_states_recreated_fix_done"* is set
- **None of the following:**
  - **For any country where:**
    - Country flag *"orion_free_states"* is set
    - The capital planet exists
- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Orion OR Planet flag *"planet_orion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Orion OR Planet flag *"planet_orion"* is set
  - *Log: "STH_fix.272: attempting to recreate Orion Free States on Vondem"*
  - Rename to **"Vondem"**
  - Set Carrier Flag: Planet Orion
  - Set planet flag *"planet_orion"*
  - Remember this globally as target *"orionPlanet"*
  - **If the following is true:**
    - **Not:** Target "orionSpecies" exists
    - **Any Galaxy Species:**
      - Species class is **Humanoid**
  - **Then do:**
    - **Random Galaxy Species:**
      - **Where:**
        - Species class is **Humanoid**
      - Set species flag *"strong_species"*
      - Set species flag *"natural_pheromones"*
      - Set species flag *"orion_species"*
      - Set species flag *"organic_species"*
      - Remember this globally as target *"orionSpecies"*
  - **If the following is true:**
    - **Not:** Target "orionSpecies" exists
  - **Then do:**
    - **Create a new species:**
      - Name: Orion
      - Class: Humanoid
      - Portrait: Orion
      - Homeworld: THIS
      - Namelist: Orion
      - **Traits:**
        - Trait: Thrifty
        - Trait: Strong
        - Trait: Natural Pheromones
        - Trait: Organic
        - Trait: Deviants
        - Trait: Untrustworthy
        - Ideal Planet Class: Class M-O (Temperate)
      - **Effect:**
        - Set species flag *"strong_species"*
        - Set species flag *"natural_pheromones"*
        - Set species flag *"orion_species"*
        - Set species flag *"organic_species"*
        - Remember this globally as target *"orionSpecies"*
  - **Create a new country:**
    - Name: Orion Trade Union
    - Type: Fail text
    - Ignore Initial Colony Error: **yes**
    - **Civics:**
      - Civic: Criminal Heritage
      - Civic: Slave Bazaars
    - Origin: Proxy State
    - Authority: Corporate
    - Name List: Orion
    - **Ethos:**
      - Ethic: Militarist
      - Ethic: Authoritarian
      - Ethic: Materialist
    - Species: Event Target:OrionSpecies
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Orion.Dds
      - **Background:**
        - Category: Backgrounds
        - File: Circle.Dds
      - **Colors:**
        - customcolor1951
        - customcolor1915
        - null
        - null
    - Ship Prefix:
    - **Effect:**
      - Set Graphical Culture: Orion 01
      - Set City Graphical Culture: Arthropoid 01
      - Set country flag *"orion_free_states"*
      - Set country flag *"sth_uses_plasma_weapons"*
      - Set country flag *"criminal_syndicate"*
      - Set country flag *"custom_start_screen"*
      - Set country flag *"generic_ent"*
      - Set country flag *"alpha_beta_empire"*
      - Set country flag *"init_spawned"*
      - Set country flag *"first_alien_life"*
      - Set country flag *"first_contact_event"*
      - Set country flag *"sth_medium_galaxy"*
      - Set country flag *"botf_minor"*
      - Set country flag *"significant_power"*
      - Set country flag *"sth_orion_recreated_via_fix"*
      - Remember this globally as target *"orion_free_states"*
  - Transfer ownership to: Target "orion free states"
  - Set Capital: **yes**
  - Generate Start Buildings: **yes**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"orion_free_states"* is set
    - Remember this globally as target *"orion_free_states"*
    - **The species:**
      - Set species flag *"strong_species"*
      - Set species flag *"natural_pheromones"*
      - Set species flag *"orion_species"*
      - Set species flag *"organic_species"*
      - Remember this globally as target *"orionSpecies"*
    - Add Appropriate Start Techs: **yes**
    - Set Starting Resources: **yes**
    - Generate Major Empire Start Fleets: **yes**
    - **Owner Species:**
      - Set Species Homeworld: Prevprev
    - Set Country Type: Fail text
  - Transfer ownership to: Target "orion free states"
  - **Every Owned Pop Group:**
    - Kill Single Pop: **yes**
  - **Create Pop Group:**
    - Species: Owner Main Species
    - `size = 2000`
    - **Ethos:**
      - Ethic: Materialist
    - **Effect:**
      - Set Pop Group Flag: Init Spawn
  - **Create Pop Group:**
    - Species: Owner Main Species
    - `size = 1500`
    - **Ethos:**
      - Ethic: Authoritarian
    - **Effect:**
      - Set Pop Group Flag: Init Spawn
  - **Create Pop Group:**
    - Species: Owner Main Species
    - `size = 500`
    - **Ethos:**
      - Ethic: Militarist
    - **Effect:**
      - Set Pop Group Flag: Init Spawn
  - **The star system:**
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Transfer ownership to: Target "orion free states"
    - **Otherwise:**
      - **Create Starbase:**
        - Size: Outpost
        - Owner: Event Target:Orion Free States
    - **Every System Planet:**
      - **Where:**
        - Has Deposit For: Mining Station
        - Has Mining Station: **no**
      - **Create Mining Station:**
        - Owner: Event Target:Orion Free States
    - **Every System Planet:**
      - **Where:**
        - Has Deposit For: Research Station
        - Has Research Station: **no**
      - **Create Research Station:**
        - Owner: Event Target:Orion Free States
    - **Every System Planet:**
      - **Set Surveyed:**
        - Surveyed: **yes**
        - Surveyor: Event Target:Orion Free States
  - Set global flag *"orion_free_states_started"*
  - Set global flag *"sth_orion_free_states_recreated_fix_done"*
  - *Log: "STH_fix.272: recreated Orion Free States on Vondem"*

## Flags set by this event

`alpha_beta_empire`, `botf_minor`, `criminal_syndicate`, `custom_start_screen`, `first_alien_life`, `first_contact_event`, `generic_ent`, `init_spawned`, `natural_pheromones`, `organic_species`, `orion_free_states`, `orion_free_states_started`, `orion_species`, `planet_orion`, `significant_power`, `sth_medium_galaxy`, `sth_orion_free_states_recreated_fix_done`, `sth_orion_recreated_via_fix`, `sth_uses_plasma_weapons`, `strong_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
