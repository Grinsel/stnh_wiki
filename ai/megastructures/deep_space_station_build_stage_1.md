# Deep Space Station Construction

- **Type:** Megastructure
- **ID:** `deep_space_station_build_stage_1`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=deep_space_station_build_stage_1](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=deep_space_station_build_stage_1)

## Description

Lay the foundations for a new deep space station to defend our borders.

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
  - +75 Duranium Plates
  - +7500 Alloys
  - +300 Trained Officers
  - +5 Tallonian Crystal
  - +150 Kemocite
  - +175 Unity

## Potential (when it appears as an option)

- Is Major Country: **yes**
- **None of these:**
  - Country flag *"undine_vanguard"* is set
  - Is Borg Empire: **yes**
  - Country flag *"cardassian_union"* is set
- Has researched **Large Scale Space Manufacturing**
- **Not all of these:**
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

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The source:**
  - **Not:** Country flag *"deep_space_station_cooldown"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"deep_space_station_owner"*
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Set country flag *"deep_space_station_cooldown"* (35 years)
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Set country flag *"deep_space_station_cooldown"* (10 years)
- **The source's source -> The planet:**
  - Remember this as target *"deep_space_station_location"*
  - Apply modifier **"Has Megastructure"** for -1 days
- **Create a new fleet:**
  - Name: Deep Space Station
  - **Settings:**
    - Spawn Debris: **no**
    - Uses Naval Capacity: **yes**
    - Can Change Composition: **no**
    - Can Upgrade: **no**
  - **Effect:**
    - Transfer ownership to: Target "deep space station owner"
    - **Create a new ship:**
      - Name:
      - Design: Deep Space Station
      - Graphical Culture: Event Target:Deep Space Station Owner
      - **Effect:**
        - **If the following is true:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"deep_space_1"* is set
        - **Then do:**
          - Set ship flag *"deep_space_1"*
          - Rename to **"Deep Space 1"**
          - **The fleet:**
            - Set fleet flag *"deep_space_1"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"deep_space_2"* is set
        - **Then do:**
          - Set ship flag *"deep_space_2"*
          - Rename to **"Deep Space 2"**
          - **The fleet:**
            - Set fleet flag *"deep_space_2"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"deep_space_3"* is set
        - **Then do:**
          - Set ship flag *"deep_space_3"*
          - Rename to **"Deep Space 3"**
          - **The fleet:**
            - Set fleet flag *"deep_space_3"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"deep_space_4"* is set
        - **Then do:**
          - Set ship flag *"deep_space_4"*
          - Rename to **"Deep Space 4"**
          - **The fleet:**
            - Set fleet flag *"deep_space_4"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"deep_space_5"* is set
        - **Then do:**
          - Set ship flag *"deep_space_5"*
          - Rename to **"Deep Space 5"**
          - **The fleet:**
            - Set fleet flag *"deep_space_5"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"deep_space_6"* is set
        - **Then do:**
          - Set ship flag *"deep_space_6"*
          - Rename to **"Deep Space 6"**
          - **The fleet:**
            - Set fleet flag *"deep_space_6"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"deep_space_7"* is set
        - **Then do:**
          - Set ship flag *"deep_space_7"*
          - Rename to **"Deep Space 8"**
          - **The fleet:**
            - Set fleet flag *"deep_space_7"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"deep_space_8"* is set
        - **Then do:**
          - Set ship flag *"deep_space_8"*
          - Rename to **"Deep Space 8"**
          - **The fleet:**
            - Set fleet flag *"deep_space_8"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"deep_space_09"* is set
        - **Then do:**
          - Set ship flag *"deep_space_09"*
          - Rename to **"Deep Space 11"**
          - **The fleet:**
            - Set fleet flag *"deep_space_09"*
        - **Otherwise, if:**
          - **None of the following:**
            - **The owner:**
              - **For any owned ship where:**
                - Ship flag *"deep_space_10"* is set
        - **Then do:**
          - Set ship flag *"deep_space_10"*
          - Rename to **"Deep Space 10"**
          - **The fleet:**
            - Set fleet flag *"deep_space_10"*
    - **Set Location:**
      - **Target:** event_target:deep_space_station_location
      - +10 Distance
    - Set fleet flag *"deep_space_station_fleet"*
- Remove Megastructure: Fromfrom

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
- `deep_space_station_cooldown`
- `deep_space_station_fleet`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
