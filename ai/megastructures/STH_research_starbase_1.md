# Build Orbital Research Starbase

- **Type:** Megastructure
- **ID:** `STH_research_starbase_1`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_research_starbase_1](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_research_starbase_1)

## Description

Builds a dedicated Scientific Starbase in orbit of this planetary body to conduct and produce research.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 600 days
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
  - +150 Duranium Plates
  - +3000 Alloys
  - +50 Trained Officers
  - +200 Unity

## Potential (when it appears as an option)

- Is Medium Country: **no**
- Has researched **Large Scale Space Manufacturing**

## Possible (conditions to build)

- Is Inside Border: From
- **The source:**
  - **Not:** Country flag *"research_starbase_cooldown"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"reearch_starbase_owner"*
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Set country flag *"research_starbase_cooldown"* (45 years)
  - **Otherwise:**
    - Set country flag *"research_starbase_cooldown"* (5 years)
- **The source's source -> The planet:**
  - Remember this as target *"reearch_starbase_fleet_location"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Reearch Starbase Fleet
  - *@this = true*
- **If the following is true:**
  - **Target "reearch starbase fleet location":**
    - Is Inside Border: Event Target:Reearch Starbase Owner
- **Then do:**
  - **Create a new fleet:**
    - Name: Research Starbase
    - **Settings:**
      - Spawn Debris: **no**
      - Uses Naval Capacity: **no**
      - Can Change Composition: **no**
      - Can Change Leader: **yes**
    - **Effect:**
      - Transfer ownership to: Target "reearch starbase owner"
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Science Station
        - Graphical Culture: Fromfrom.Owner
        - Prefix: **yes**
        - **Effect:**
          - +0.005 Set Disable At Health
          - **Rename:**
            - Key: \[ROOT.GetName\] Research Facility
            - Variable String: \[ROOT.GetName\]
      - **Set Location:**
        - **Target:** event_target:reearch_starbase_fleet_location
        - +10 Distance
      - Set fleet flag *"reearch_starbase_fleet"*
      - Set fleet flag *"reearch_starbase_fleet"*
      - *@fromfrom = true*
      - `planet = true`
      - Set fleet flag *"research_starbase_station"*
      - *@event_target = true*
      - `reearch_starbase_fleet_location = true`
- Remove Megastructure: Fromfrom

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `reearch_starbase_fleet`
- `research_starbase_cooldown`
- `research_starbase_station`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
