# Romulan Ministry of Science

- **Type:** Megastructure
- **ID:** `STH_rom_science_station`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_rom_science_station](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_rom_science_station)

## Description

The Science Lab is the centre of scientific research and R&D for the Romulan Imperial Navy, where new projects are developed to aid the Romulan strategy.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 800 days
- **Entity:** `research_station_frame_entity`
- **Construction entity:** `research_station_frame_entity`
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
- Country flag *"romulan_star_empire"* is set
- **None of the following:**
  - **For any country where:**
    - Country flag *"romulan_science_country"* is set
    - **For any owned fleet where:**
      - Fleet flag *"romulan_science_centre"* is set

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **The source:**
  - **Not:** Country flag *"STH_romulan_science_built"* is set
- **The source:**
  - **None of the following:**
    - **For any country where:**
      - Country flag *"romulan_science_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"romulan_science_centre"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"builderCountry"*
- Set star flag *"STH_romulan_science_built"*
- **The source:**
  - Set country flag *"STH_romulan_science_built"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Megastructure
  - Remember this as target *"rom_science_planet"*
  - Apply modifier **"Has Megastructure"** for -1 days
- **The source's source:**
  - **Rename:**
    - Key: \[fromfrom.planet.GetName\] Station
    - Variable String: \[Fromfrom.Planet.GetName\]
- **Create a new country:**
  - Name: Romulan Ministry Of Science
  - Type: Science Ship
  - Authority: Agency
  - Species: Event Target:BuilderCountry
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Praetorian Naval Museum.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - green
      - black
      - null
      - null
  - Ethos: Event Target:BuilderCountry
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Remember this as target *"romulan_science_country"*
    - Set country flag *"romulan_science_country_for:@event_target:builderCountry"*
    - Set country flag *"romulan_science_country"*
    - **Set Subject Of:**
      - Who: Event Target:BuilderCountry
      - Preset: Science Division
    - **The overlord:**
      - Apply modifier **"Science Status Research Bonus"** for -1 days
    - Set country flag *"agency_of:@event_target:builderCountry"*
    - **Create a new fleet:**
      - Name: Romulan Ministry Of Science
      - **Settings:**
        - Spawn Debris: **no**
      - **Effect:**
        - Transfer ownership to: Target "romulan science country"
        - **Create a new ship:**
          - Name:
          - Design: Romulan Ministry of Science
        - **Set Location:**
          - **Target:** event_target:rom_science_planet
          - +0 Distance
        - Remember this as target *"romulan_science_centre"*
        - Set fleet flag *"romulan_science_centre"*
        - **Target "romulan science country":**
          - Set Custom Capital Location: Event Target:Romulan Science Centre
    - **Create a new leader:**
      - Class: Random Ruler
      - Species: Event Target:BuilderCountry
      - Name:
      - +1 Skill
    - Establish Communications No Message: Event Target:BuilderCountry
    - Remove Megastructure: Fromfrom

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `STH_romulan_science_built`
- `agency_of:@event_target:builderCountry`
- `romulan_science_centre`
- `romulan_science_country`
- `romulan_science_country_for:@event_target:builderCountry`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
