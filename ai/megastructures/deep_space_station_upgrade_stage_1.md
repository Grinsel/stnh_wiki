# Upgrade Deep Space Station

- **Type:** Megastructure
- **ID:** `deep_space_station_upgrade_stage_1`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=deep_space_station_upgrade_stage_1](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=deep_space_station_upgrade_stage_1)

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
  - +35 Duranium Plates
  - +250 Alloys
  - +25 Unity
  - +100 Energy Credits

## Potential (when it appears as an option)

- **None of these:**
  - Country flag *"undine_vanguard"* is set
  - Country flag *"cardassian_union"* is set
- Has researched **Large Scale Space Manufacturing**
- **Any one of:**
  - **For any owned ship where:**
    - Ship flag *"deep_space_1"* is set
  - **For any owned ship where:**
    - Ship flag *"deep_space_2"* is set
  - **For any owned ship where:**
    - Ship flag *"deep_space_3"* is set
  - **For any owned ship where:**
    - Ship flag *"deep_space_4"* is set
  - **For any owned ship where:**
    - Ship flag *"deep_space_5"* is set
  - **For any owned ship where:**
    - Ship flag *"deep_space_6"* is set
  - **For any owned ship where:**
    - Ship flag *"deep_space_7"* is set
  - **For any owned ship where:**
    - Ship flag *"deep_space_8"* is set
  - **For any owned ship where:**
    - Ship flag *"deep_space_09"* is set
  - **For any owned ship where:**
    - Ship flag *"deep_space_10"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Set country flag *"deep_space_station_upgrade_cooldown"* (15 years)
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Set country flag *"deep_space_station_upgrade_cooldown"* (7 years)
- **The source:**
  - Set country flag *"deep_space_station_upgrade_in_progress"* (400 days)
- **The source:**
  - Remember this as target *"deep_space_station_owner"*
- **The source's source -> The planet:**
  - Remember this as target *"deep_space_station_upgrade_location"*
  - **The star system:**
    - **Random Fleet In System:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "deep space station owner"
        - **For any owned ship where:**
          - **Any one of:**
            - Ship flag *"deep_space_1"* is set
            - Ship flag *"deep_space_2"* is set
            - Ship flag *"deep_space_3"* is set
            - Ship flag *"deep_space_4"* is set
            - Ship flag *"deep_space_5"* is set
            - Ship flag *"deep_space_6"* is set
            - Ship flag *"deep_space_7"* is set
            - Ship flag *"deep_space_8"* is set
            - Ship flag *"deep_space_09"* is set
            - Ship flag *"deep_space_10"* is set
      - **Pick a random owned ship:**
        - **Where:**
          - **Any one of:**
            - Ship flag *"deep_space_1"* is set
            - Ship flag *"deep_space_2"* is set
            - Ship flag *"deep_space_3"* is set
            - Ship flag *"deep_space_4"* is set
            - Ship flag *"deep_space_5"* is set
            - Ship flag *"deep_space_6"* is set
            - Ship flag *"deep_space_7"* is set
            - Ship flag *"deep_space_8"* is set
            - Ship flag *"deep_space_09"* is set
            - Ship flag *"deep_space_10"* is set
        - Remember this as target *"deep_space_station_upgrade_ship"*
- **If the following is true:**
  - Target "deep space station upgrade ship" exists
- **Then do:**
  - **Create a new fleet:**
    - Name: Deep Space Station
    - **Settings:**
      - Spawn Debris: **no**
      - Uses Naval Capacity: **yes**
      - Can Change Composition: **no**
      - Can Change Leader: **yes**
      - Can Upgrade: **no**
    - **Effect:**
      - Transfer ownership to: Target "deep space station owner"
      - **Create a new ship:**
        - Name: Event Target:Deep Space Station Upgrade Ship
        - Random Existing Design: Deep Space Station
        - Graphical Culture: Event Target:Deep Space Station Owner
        - Prefix: **yes**
        - **Effect:**
          - +0.005 Set Disable At Health
          - **If the following is true:**
            - **Target "deep space station upgrade ship":**
              - Ship flag *"deep_space_1"* is set
          - **Then do:**
            - Set ship flag *"deep_space_1"*
            - **The fleet:**
              - Set fleet flag *"deep_space_1"*
          - **If the following is true:**
            - **Target "deep space station upgrade ship":**
              - Ship flag *"deep_space_2"* is set
          - **Then do:**
            - Set ship flag *"deep_space_2"*
            - **The fleet:**
              - Set fleet flag *"deep_space_2"*
          - **If the following is true:**
            - **Target "deep space station upgrade ship":**
              - Ship flag *"deep_space_3"* is set
          - **Then do:**
            - Set ship flag *"deep_space_3"*
            - **The fleet:**
              - Set fleet flag *"deep_space_3"*
          - **If the following is true:**
            - **Target "deep space station upgrade ship":**
              - Ship flag *"deep_space_4"* is set
          - **Then do:**
            - Set ship flag *"deep_space_4"*
            - **The fleet:**
              - Set fleet flag *"deep_space_4"*
          - **If the following is true:**
            - **Target "deep space station upgrade ship":**
              - Ship flag *"deep_space_5"* is set
          - **Then do:**
            - Set ship flag *"deep_space_5"*
            - **The fleet:**
              - Set fleet flag *"deep_space_5"*
          - **If the following is true:**
            - **Target "deep space station upgrade ship":**
              - Ship flag *"deep_space_6"* is set
          - **Then do:**
            - Set ship flag *"deep_space_6"*
            - **The fleet:**
              - Set fleet flag *"deep_space_6"*
          - **If the following is true:**
            - **Target "deep space station upgrade ship":**
              - Ship flag *"deep_space_7"* is set
          - **Then do:**
            - Set ship flag *"deep_space_7"*
            - **The fleet:**
              - Set fleet flag *"deep_space_7"*
          - **If the following is true:**
            - **Target "deep space station upgrade ship":**
              - Ship flag *"deep_space_8"* is set
          - **Then do:**
            - Set ship flag *"deep_space_8"*
            - **The fleet:**
              - Set fleet flag *"deep_space_8"*
          - **If the following is true:**
            - **Target "deep space station upgrade ship":**
              - Ship flag *"deep_space_09"* is set
          - **Then do:**
            - Set ship flag *"deep_space_09"*
            - **The fleet:**
              - Set fleet flag *"deep_space_09"*
          - **If the following is true:**
            - **Target "deep space station upgrade ship":**
              - Ship flag *"deep_space_10"* is set
          - **Then do:**
            - Set ship flag *"deep_space_10"*
            - **The fleet:**
              - Set fleet flag *"deep_space_10"*
      - **Set Location:**
        - **Target:** event_target:deep_space_station_upgrade_ship
        - +0 Distance
      - Set fleet flag *"deep_space_station_fleet"*
  - **Target "deep space station upgrade ship":**
    - **The fleet:**
      - **If the following is true:**
        - The leader exists
      - **Then do:**
        - Unassign leader
      - Delete Fleet: This
- Remove Megastructure: Fromfrom

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`deep_space_station_upgrade_stage_N`, usually the construction stages in order): **this entry** (`deep_space_station_upgrade_stage_1`) -> [Upgrade Nor Class Facility](https://www.stnewhorizons.org/ai/megastructures/deep_space_station_upgrade_stage_2.md) (`deep_space_station_upgrade_stage_2`) -> [Upgrade DS9](https://www.stnewhorizons.org/ai/megastructures/deep_space_station_upgrade_stage_3.md) (`deep_space_station_upgrade_stage_3`)

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `deep_space_09`
- `deep_space_1`
- `deep_space_10`
- `deep_space_2`
- `deep_space_3`
- `deep_space_4`
- `deep_space_5`
- `deep_space_6`
- `deep_space_7`
- `deep_space_8`
- `deep_space_station_fleet`
- `deep_space_station_upgrade_cooldown`
- `deep_space_station_upgrade_in_progress`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
