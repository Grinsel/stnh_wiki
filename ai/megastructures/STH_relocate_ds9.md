# Relocate Station to Wormhole

- **Type:** Megastructure
- **ID:** `STH_relocate_ds9`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_relocate_ds9](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_relocate_ds9)

## Description

Deploy a Deep Space Station at the mouth of the Wormhole to lay claim to it.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 90 days
- **Entity:** `federation_nor_starbase_nor_core_section_1_entity`
- **Construction entity:** `federation_nor_starbase_nor_core_section_1_entity`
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
  - +75 Kemocite
  - +50 Unity

## Potential (when it appears as an option)

- Global flag *"bajoran_wormhole_discovered"* is set
- Has researched **Large Scale Space Manufacturing**
- **Not all of these:**
  - **For any owned ship where:**
    - Ship flag *"deep_space_nine"* is set
- **Any one of:**
  - **For any owned planet where:**
    - Has Carrier Flag: Planet Bajor OR Has Carrier Flag: Bajor
  - **For any subject where:**
    - **For any owned planet where:**
      - Has Carrier Flag: Planet Bajor OR Has Carrier Flag: Bajor

## Possible (conditions to build)

- starbase exists
- **Any System Planet:**
  - Has Carrier Flag: Planet Bajor OR Has Carrier Flag: Bajor

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"deep_space_station_nine_owner"*
  - Set country flag *"deep_space_nine_enabled"*
- **The source's source -> The planet:**
  - Remember this as target *"deep_space_station_nine_location"*
- **Create a new fleet:**
  - Name: Deep Space Nine
  - **Settings:**
    - Spawn Debris: **yes**
    - Uses Naval Capacity: **yes**
    - Can Upgrade: **no**
  - **Effect:**
    - Transfer ownership to: Target "deep space station nine owner"
    - **Create a new ship:**
      - Name: Deep Space Nine
      - Random Existing Design: Nor-Class Station
      - Graphical Culture: From.Owner
      - Prefix: **yes**
      - **Effect:**
        - +0.005 Set Disable At Health
        - Set ship flag *"deep_space_nine"*
    - **Set Location:**
      - **Target:** event_target:deep_space_station_nine_location.star
      - +260 Angle
      - -150 Distance
    - Set fleet flag *"deep_space_nine_fleet"*
- Remove Megastructure: Fromfrom
- **The star system:**
  - **Starbase:**
    - **The fleet:**
      - Destroy Fleet: This
  - **Create Starbase:**
    - Size: Starbase (Level I)
    - Owner: Root.Owner
    - Module: Shipyard
    - Module: Trading Hub
    - **Effect:**
      - Remember this as target *"bajoran_station"*
      - **The fleet:**
        - Rename to **"Bajoran Outpost"**
  - **Every Megastructure:**
    - **Where:**
      - Is Megastructure Type: Terok Nor
    - Remove Megastructure: This

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `deep_space_nine`
- `deep_space_nine_enabled`
- `deep_space_nine_fleet`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
