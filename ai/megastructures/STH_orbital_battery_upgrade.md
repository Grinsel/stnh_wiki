# Upgrade Orbital Defenses

- **Type:** Megastructure
- **ID:** `STH_orbital_battery_upgrade`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_orbital_battery_upgrade](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_orbital_battery_upgrade)

## Description

Upgrade the Orbital Defense grid to the latest design in the ship designer.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 360 days
- **Entity:** `fed_ent_naval_museum_entity`
- **Construction entity:** `fed_ent_naval_museum_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_orbital_battery_background`
- **File:** `STH_orbital_batteries.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +350 Energy Credits
  - +200 Duranium Plates
  - +500 Alloys
  - +25 Trained Officers
  - +75 Unity

## Potential (when it appears as an option)

- Is Medium Country: **no**
- Has researched **Large Scale Space Manufacturing**

## Possible (conditions to build)

- **The star system:**
  - Is owned by The source

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"orbital_battery_owner"*
- **The source's source -> The planet:**
  - Remember this as target *"orbital_battery_location"*
- **If the following is true:**
  - **Target "orbital battery location":**
    - **The star system:**
      - Is owned by Target "orbital battery owner"
- **Then do:**
  - **The source:**
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - Set country flag *"orbital_battery_upgrade_cooldown"* (10 years)
    - **Otherwise:**
      - Set country flag *"orbital_battery_upgrade_cooldown"* (5 years)
  - **Target "orbital battery location":**
    - Set planet flag *"orbital_battery_location_upgrade"* (2 days)
    - Set Carrier Flag: Orbital Battery Protection
    - Set Carrier Flag: Orbital Battery Fleet
    - *@this = true*
    - **Every Fleet In Orbit:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "orbital battery owner"
        - **Any one of:**
          - Fleet flag *"orbital_battery_fleet"* is set
          - **For any owned ship where:**
            - Ship size is **Orbital Cannon**
      - Set fleet flag *"orbital_battery_fleet"*
      - Set fleet flag *"orbital_battery_fleet"*
      - *@event_target = true*
      - `orbital_battery_location = true`
    - **The star system:**
      - **Every Fleet In System:**
        - **Where:**
          - **The owner:**
            - Is the same as Target "orbital battery owner"
          - Fleet flag *"orbital_battery_fleet"* is set
          - *@event_target = true*
          - `orbital_battery_location = true`
        - **If the following is true:**
          - The leader exists
        - **Then do:**
          - Unassign leader
        - **Every Owned Ship:**
          - **Where:**
            - Ship size is **Orbital Cannon**
          - Delete Ship: This
        - Delete Fleet: This
  - **Create a new fleet:**
    - Name: Orbital Defense Grid
    - **Settings:**
      - Spawn Debris: **no**
      - Uses Naval Capacity: **no**
      - Can Change Composition: **no**
    - **Effect:**
      - Transfer ownership to: Target "orbital battery owner"
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Orbital Cannon
        - Graphical Culture: Event Target:Orbital Battery Owner
        - Prefix: **no**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Orbital Cannon
        - Graphical Culture: Event Target:Orbital Battery Owner
        - Prefix: **no**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Orbital Cannon
        - Graphical Culture: Event Target:Orbital Battery Owner
        - Prefix: **no**
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Orbital Cannon
        - Graphical Culture: Event Target:Orbital Battery Owner
        - Prefix: **no**
      - **Set Location:**
        - **Target:** event_target:orbital_battery_location
        - +10 Distance
      - Set fleet flag *"orbital_battery_fleet"*
      - Set fleet flag *"orbital_battery_fleet"*
      - *@event_target = true*
      - `orbital_battery_location = true`
- Remove Megastructure: Fromfrom

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `orbital_battery_fleet`
- `orbital_battery_location_upgrade`
- `orbital_battery_upgrade_cooldown`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
