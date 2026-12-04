# Orbital Defense Station

- **Type:** Megastructure
- **ID:** `STH_orbital_battery_1`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_orbital_battery_1](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_orbital_battery_1)

## Description

An orbital defense grid designed to provide additional defensive for a planet or system.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 600 days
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
  - +150 Duranium Plates
  - +3000 Alloys
  - +50 Trained Officers
  - +200 Unity

## Potential (when it appears as an option)

- Is Medium Country: **no**
- Has researched **Large Scale Space Manufacturing**

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The source:**
  - **Not:** Country flag *"orbital_battery_cooldown"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"orbital_battery_owner"*
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Set country flag *"orbital_battery_cooldown"* (45 years)
  - **Otherwise:**
    - Set country flag *"orbital_battery_cooldown"* (5 years)
- **The source's source -> The planet:**
  - Remember this as target *"orbital_battery_location"*
  - Set Carrier Flag: Orbital Battery Protection
  - Set Carrier Flag: Orbital Battery Fleet
  - *@this = true*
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
      - Graphical Culture: From.Owner
      - Prefix: **no**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Orbital Cannon
      - Graphical Culture: From.Owner
      - Prefix: **no**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Orbital Cannon
      - Graphical Culture: From.Owner
      - Prefix: **no**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Orbital Cannon
      - Graphical Culture: From.Owner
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

- `orbital_battery_cooldown`
- `orbital_battery_fleet`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
