# Build a Nor Class Facility

- **Type:** Megastructure
- **ID:** `nor_space_station_build_stage_1`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=nor_space_station_build_stage_1](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=nor_space_station_build_stage_1)

## Description

Central Command demands a show of power in this region, constructing a Nor Class facility will demonstrate that power.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 850 days
- **Entity:** `fed_ent_naval_museum_entity`
- **Construction entity:** `fed_ent_naval_museum_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_deep_space_stations.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +175 Duranium Plates
  - +6000 Alloys
  - +150 Magnesite
  - +250 Trained Officers
  - +2500 Energy Credits
  - +50 Unity

## Potential (when it appears as an option)

- Country flag *"cardassian_union"* is set
- Has researched **Large Scale Space Manufacturing**
- **Not all of these:**
  - **For any owned ship where:**
    - Ship flag *"nor_station_1"* is set
  - **For any owned ship where:**
    - Ship flag *"nor_station_2"* is set
  - **For any owned ship where:**
    - Ship flag *"nor_station_3"* is set
  - **For any owned ship where:**
    - Ship flag *"nor_station_4"* is set
  - **For any owned ship where:**
    - Ship flag *"nor_station_5"* is set

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The source:**
  - **Not:** Country flag *"nor_space_station_cooldown"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"nor_space_station_owner"*
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Set country flag *"nor_space_station_cooldown"* (20 years)
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Set country flag *"nor_space_station_cooldown"* (10 years)
- **The source's source -> The planet:**
  - Remember this as target *"nor_space_station_location"*
- **Create a new fleet:**
  - Name: Nor Class Installation
  - **Settings:**
    - Spawn Debris: **no**
    - Uses Naval Capacity: **yes**
    - Can Change Composition: **no**
    - Can Upgrade: **no**
  - **Effect:**
    - Transfer ownership to: Target "nor space station owner"
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Nor-Class Station
      - Graphical Culture: From.Owner
      - Prefix: **yes**
      - **Effect:**
        - **If the following is true:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"nor_station_1"* is set
        - **Then do:**
          - Set ship flag *"nor_station_1"*
          - **The fleet:**
            - Set fleet flag *"nor_fleet_station_1"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"nor_station_2"* is set
        - **Then do:**
          - Set ship flag *"nor_station_2"*
          - **The fleet:**
            - Set fleet flag *"nor_fleet_station_2"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"nor_station_3"* is set
        - **Then do:**
          - Set ship flag *"nor_station_3"*
          - **The fleet:**
            - Set fleet flag *"nor_fleet_station_3"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"nor_station_4"* is set
        - **Then do:**
          - Set ship flag *"nor_station_4"*
          - **The fleet:**
            - Set fleet flag *"nor_fleet_station_4"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"nor_station_5"* is set
        - **Then do:**
          - Set ship flag *"nor_station_5"*
          - **The fleet:**
            - Set fleet flag *"nor_fleet_station_5"*
    - **Set Location:**
      - **Target:** event_target:nor_space_station_location
      - +50 Distance
    - Set fleet flag *"nor_space_station_fleet"*
- Remove Megastructure: Fromfrom

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `nor_fleet_station_1`
- `nor_fleet_station_2`
- `nor_fleet_station_3`
- `nor_fleet_station_4`
- `nor_fleet_station_5`
- `nor_space_station_cooldown`
- `nor_space_station_fleet`
- `nor_station_1`
- `nor_station_2`
- `nor_station_3`
- `nor_station_4`
- `nor_station_5`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
