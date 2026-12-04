# Upgrade Orbital Research Starbase

- **Type:** Megastructure
- **ID:** `STH_research_starbase_upgrade`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_research_starbase_upgrade](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_research_starbase_upgrade)

## Description

Upgrades a dedicated Scientific Starbase in orbit of this planetary body to conduct and produce research.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 360 days
- **Entity:** `research_station_frame_entity`
- **Construction entity:** `research_station_frame_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_orbital_battery_background`
- **File:** `STH_science.txt`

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

## On Build Complete (what happens when finished)

- **The source:**
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Set country flag *"research_starbase_upgrade_cooldown"* (10 years)
  - **Otherwise:**
    - Set country flag *"research_starbase_upgrade_cooldown"* (5 years)
  - Remove country flag *"research_starbase_upgrade_in_progress"*
- **The source:**
  - Remember this as target *"research_starbase_owner"*
- **The source's source -> The planet:**
  - Remember this as target *"research_starbase_location"*
- **If the following is true:**
  - **Target "research starbase location":**
    - Is Inside Border: Event Target:Research Starbase Owner
- **Then do:**
  - **Target "research starbase location":**
    - **The star system:**
      - **Random Fleet In System:**
        - **Where:**
          - **The owner:**
            - Is the same as Target "research starbase owner"
          - Fleet flag *"research_starbase_station"* is set
          - *@event_target = true*
          - `research_starbase_location = true`
        - **Pick a random owned ship:**
          - **Where:**
            - Ship size is **Science Station**
          - Remember this as target *"research_starbase_upgrade_ship"*
  - **If the following is true:**
    - Target "research starbase upgrade ship" exists
  - **Then do:**
    - **Create a new fleet:**
      - Name: Research Starbase
      - **Settings:**
        - Spawn Debris: **no**
        - Uses Naval Capacity: **no**
        - Can Change Composition: **no**
        - Can Change Leader: **yes**
      - **Effect:**
        - Transfer ownership to: Target "research starbase owner"
        - **Create a new ship:**
          - Name: Event Target:Research Starbase Upgrade Ship
          - Random Existing Design: Science Station
          - Graphical Culture: Event Target:Research Starbase Owner
          - Prefix: **yes**
          - **Effect:**
            - +0.005 Set Disable At Health
        - **Set Location:**
          - **Target:** event_target:research_starbase_upgrade_ship
          - +0 Distance
        - Set fleet flag *"reearch_starbase_fleet"*
        - Set fleet flag *"research_starbase_station"*
        - *@event_target = true*
        - `research_starbase_location = true`
    - **Target "research starbase upgrade ship":**
      - **The fleet:**
        - **If the following is true:**
          - The leader exists
        - **Then do:**
          - Unassign leader
        - Delete Fleet: This
- Remove Megastructure: Fromfrom

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `reearch_starbase_fleet`
- `research_starbase_station`
- `research_starbase_upgrade_cooldown`
- `research_starbase_upgrade_in_progress`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
