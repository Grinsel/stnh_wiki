# Klingon Imperial Lab

- **Type:** Megastructure
- **ID:** `STH_kdf_science_station`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_kdf_science_station](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_kdf_science_station)

## Description

The Science Lab is the centre of scientific research and R&D for the Klingon Defence Force, where new projects are developed to aid the Klingon war efforts.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 800 days
- **Entity:** `klingon_great_house_station_entity`
- **Construction entity:** `klingon_great_house_station_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_science.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +50 Duranium Plates
  - +1000 Minerals
  - +100 Unity
- **Upkeep:**
  - +15 Energy Credits

## Potential (when it appears as an option)

- Has researched **Advanced Scientific Method**
- Country flag *"klingon_empire"* is set

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **The source:**
  - **Not:** Country flag *"klingon_science_station_built"* is set

## On Build Complete (what happens when finished)

- Set star flag *"klingon_science_built"*
- **The source:**
  - Remember this as target *"owner"*
- **The source:**
  - Remember this as target *"kdfbuilderCountry"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Science Centre
  - Set Carrier Flag: Has Klingon Science
  - Remember this globally as target *"klingon_science_planet"*
- Remember this as target *"solar_system"*
- **The source:**
  - Set country flag *"klingon_science_station_built"*
- **The source's source:**
  - **Rename:**
    - Key: \[fromfrom.planet.GetName\] Station
    - Variable String: \[Fromfrom.Planet.GetName\]
- **If the following is true:**
  - **Target "kdfbuilderCountry":**
    - Country flag *"klingon_empire"* is set
- **Then do:**
  - **The owner:**
    - Set country flag *"klingon_science_station"*
  - **Create a new country:**
    - Name: Klingon Science Service
    - Type: Science Ship
    - Authority: Agency
    - Species: Event Target:KdfbuilderCountry
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Klingon War Museum.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - red
        - black
        - null
        - null
    - Ethos: Event Target:KdfbuilderCountry
    - Ignore Initial Colony Error: **yes**
    - **Effect:**
      - Remember this as target *"klingon_science_country"*
      - Set country flag *"klingon_science_country_for:@event_target:kdfbuilderCountry"*
      - Set country flag *"klingon_science_country"*
      - **Set Subject Of:**
        - Who: Event Target:KdfbuilderCountry
        - Preset: Science Division
      - **The overlord:**
        - Apply modifier **"Science Status Research Bonus"** for -1 days
      - Set country flag *"agency_of:@event_target:kdfbuilderCountry"*
      - **Create a new fleet:**
        - Name: Klingon Science Service
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "klingon science country"
          - **Create a new ship:**
            - Name:
            - Design: Klingon War and Science Station
          - **Set Location:**
            - **Target:** event_target:klingon_science_planet
            - +15 Distance
          - Remember this as target *"klingon_science_station"*
          - Set fleet flag *"klingon_science_station"*
          - **Target "klingon science country":**
            - Set Custom Capital Location: Event Target:Klingon Science Station
      - **Create a new leader:**
        - Class: Random Ruler
        - Species: Event Target:KdfbuilderCountry
        - Name:
        - +3 Skill
      - Establish Communications No Message: Event Target:KdfbuilderCountry
      - Remove Megastructure: Fromfrom

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `agency_of:@event_target:kdfbuilderCountry`
- `klingon_science_built`
- `klingon_science_country`
- `klingon_science_country_for:@event_target:kdfbuilderCountry`
- `klingon_science_station`
- `klingon_science_station_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
