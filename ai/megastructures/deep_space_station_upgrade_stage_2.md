# Upgrade Nor Class Facility

- **Type:** Megastructure
- **ID:** `deep_space_station_upgrade_stage_2`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=deep_space_station_upgrade_stage_2](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=deep_space_station_upgrade_stage_2)

## Description

Keeping our defences up to date is key to ensuring that our borders are secure. Upgrade a Deep Space Station to the latest design.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 360 days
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
  - +7000 Alloys
  - +250 Trained Officers
  - +2500 Energy Credits
  - +50 Unity

## Potential (when it appears as an option)

- Country flag *"cardassian_union"* is set
- Has researched **Large Scale Space Manufacturing**
- **Any one of:**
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

## On Build Complete (what happens when finished)

- **The source:**
  - Set country flag *"nor_space_station_upgrade_cooldown"* (7 years)
- **The source:**
  - Set country flag *"nor_space_station_upgrade_in_progress"* (400 days)
- **The source:**
  - Remember this as target *"nor_space_station_owner"*
- **The source's source -> The planet:**
  - Remember this as target *"nor_space_station_upgrade_location"*
  - **The star system:**
    - **Random Fleet In System:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "nor space station owner"
        - **For any owned ship where:**
          - Ship flag *"nor_station_1"* is set OR Ship flag *"nor_station_2"* is set OR Ship flag *"nor_station_3"* is set OR Ship flag *"nor_station_4"* is set OR Ship flag *"nor_station_5"* is set
      - **Pick a random owned ship:**
        - **Where:**
          - Ship flag *"nor_station_1"* is set OR Ship flag *"nor_station_2"* is set OR Ship flag *"nor_station_3"* is set OR Ship flag *"nor_station_4"* is set OR Ship flag *"nor_station_5"* is set
        - Remember this as target *"nor_space_station_upgrade_ship"*
- **If the following is true:**
  - Target "nor space station upgrade ship" exists
- **Then do:**
  - **Create a new fleet:**
    - Name: Nor Class Installation
    - **Settings:**
      - Spawn Debris: **no**
      - Uses Naval Capacity: **yes**
      - Can Change Composition: **no**
      - Can Change Leader: **yes**
      - Can Upgrade: **no**
    - **Effect:**
      - Transfer ownership to: Target "nor space station owner"
      - **Create a new ship:**
        - Name: Event Target:Nor Space Station Upgrade Ship
        - Random Existing Design: Nor-Class Station
        - Graphical Culture: Event Target:Nor Space Station Owner
        - Prefix: **yes**
        - **Effect:**
          - +0.005 Set Disable At Health
          - **If the following is true:**
            - **Target "nor space station upgrade ship":**
              - Ship flag *"nor_station_1"* is set
          - **Then do:**
            - Set ship flag *"nor_station_1"*
            - **The fleet:**
              - Set fleet flag *"nor_fleet_station_1"*
          - **If the following is true:**
            - **Target "nor space station upgrade ship":**
              - Ship flag *"nor_station_2"* is set
          - **Then do:**
            - Set ship flag *"nor_station_2"*
            - **The fleet:**
              - Set fleet flag *"nor_fleet_station_2"*
          - **If the following is true:**
            - **Target "nor space station upgrade ship":**
              - Ship flag *"nor_station_3"* is set
          - **Then do:**
            - Set ship flag *"nor_station_3"*
            - **The fleet:**
              - Set fleet flag *"nor_fleet_station_3"*
          - **If the following is true:**
            - **Target "nor space station upgrade ship":**
              - Ship flag *"nor_station_4"* is set
          - **Then do:**
            - Set ship flag *"nor_station_4"*
            - **The fleet:**
              - Set fleet flag *"nor_fleet_station_4"*
          - **If the following is true:**
            - **Target "nor space station upgrade ship":**
              - Ship flag *"nor_station_5"* is set
          - **Then do:**
            - Set ship flag *"nor_station_5"*
            - **The fleet:**
              - Set fleet flag *"nor_fleet_station_5"*
      - **Set Location:**
        - **Target:** event_target:nor_space_station_upgrade_ship
        - +0 Distance
  - **Target "nor space station upgrade ship":**
    - **The fleet:**
      - **If the following is true:**
        - The leader exists
      - **Then do:**
        - Unassign leader
      - Delete Fleet: This
- Remove Megastructure: Fromfrom

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`deep_space_station_upgrade_stage_N`, usually the construction stages in order): [Upgrade Deep Space Station](https://www.stnewhorizons.org/ai/megastructures/deep_space_station_upgrade_stage_1.md) (`deep_space_station_upgrade_stage_1`) -> **this entry** (`deep_space_station_upgrade_stage_2`) -> [Upgrade DS9](https://www.stnewhorizons.org/ai/megastructures/deep_space_station_upgrade_stage_3.md) (`deep_space_station_upgrade_stage_3`)

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `nor_fleet_station_1`
- `nor_fleet_station_2`
- `nor_fleet_station_3`
- `nor_fleet_station_4`
- `nor_fleet_station_5`
- `nor_space_station_upgrade_cooldown`
- `nor_space_station_upgrade_in_progress`
- `nor_station_1`
- `nor_station_2`
- `nor_station_3`
- `nor_station_4`
- `nor_station_5`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
