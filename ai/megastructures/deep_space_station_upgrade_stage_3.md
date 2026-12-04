# Upgrade DS9

- **Type:** Megastructure
- **ID:** `deep_space_station_upgrade_stage_3`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=deep_space_station_upgrade_stage_3](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=deep_space_station_upgrade_stage_3)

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

- **Not:** Country flag *"undine_vanguard"* is set
- Has researched **Large Scale Space Manufacturing**
- **Any one of:**
  - **For any owned ship where:**
    - Ship flag *"deep_space_nine"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Set country flag *"ds9_upgrade_cooldown"* (7 years)
- **The source:**
  - Set country flag *"ds9_upgrade_in_progress"* (400 days)
- **The source:**
  - Remember this as target *"ds9_owner"*
- **The source's source -> The planet:**
  - Remember this as target *"ds9_upgrade_location"*
  - **The star system:**
    - **Random Fleet In System:**
      - **Where:**
        - **The owner:**
          - Is the same as Target "ds9 owner"
        - **For any owned ship where:**
          - Ship flag *"deep_space_nine"* is set
      - **Pick a random owned ship:**
        - **Where:**
          - Ship flag *"deep_space_nine"* is set
        - Remember this as target *"ds9_upgrade_ship"*
- **If the following is true:**
  - Target "ds9 upgrade ship" exists
- **Then do:**
  - **Create a new fleet:**
    - Name: Deep Space Nine
    - **Settings:**
      - Spawn Debris: **no**
      - Uses Naval Capacity: **yes**
      - Can Change Composition: **no**
      - Can Change Leader: **yes**
      - Can Upgrade: **no**
    - **Effect:**
      - Transfer ownership to: Target "ds9 owner"
      - **Create a new ship:**
        - Name: Event Target:Ds9 Upgrade Ship
        - Random Existing Design: Nor-Class Station
        - Graphical Culture: Event Target:Ds9 Owner
        - Prefix: **yes**
        - **Effect:**
          - +0.005 Set Disable At Health
          - Set ship flag *"deep_space_nine"*
          - **The fleet:**
            - Set fleet flag *"deep_space_nine"*
          - Apply modifier **"Deep Space Nine"** for -1 days
      - **Set Location:**
        - **Target:** event_target:ds9_upgrade_ship
        - +0 Distance
      - Set fleet flag *"deep_space_nine_fleet"*
  - **Target "ds9 upgrade ship":**
    - **The fleet:**
      - **If the following is true:**
        - The leader exists
      - **Then do:**
        - Unassign leader
      - Delete Fleet: This
- Remove Megastructure: Fromfrom

## Upgrade chain and stages

The data has no explicit "upgrade from" link for this entry; these relations are read from its IDs and effects:

- Same series (`deep_space_station_upgrade_stage_N`, usually the construction stages in order): [Upgrade Deep Space Station](https://www.stnewhorizons.org/ai/megastructures/deep_space_station_upgrade_stage_1.md) (`deep_space_station_upgrade_stage_1`) -> [Upgrade Nor Class Facility](https://www.stnewhorizons.org/ai/megastructures/deep_space_station_upgrade_stage_2.md) (`deep_space_station_upgrade_stage_2`) -> **this entry** (`deep_space_station_upgrade_stage_3`)

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `deep_space_nine`
- `deep_space_nine_fleet`
- `ds9_upgrade_cooldown`
- `ds9_upgrade_in_progress`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
