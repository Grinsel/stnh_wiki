# Dominion Sciences

- **Type:** Megastructure
- **ID:** `STH_dom_science_station`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_dom_science_station](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_dom_science_station)

## Description

The Science Station is the centre of our scientific research and R&D, where the best and brightest scientific minds work on exciting new projects all for the greater good of the Founders.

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
  - +10 Energy Credits

## Potential (when it appears as an option)

- Has researched **Advanced Scientific Method**
- Country flag *"the_dominion"* is set

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **The source:**
  - **Not:** Country flag *"STH_dominion_science_built"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"dombuilderCountry"*
- Set star flag *"STH_dominion_science_built"*
- **The source:**
  - Set country flag *"STH_dominion_science_built"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Megastructure
  - Remember this as target *"dom_science_planet"*
  - Apply modifier **"Has Megastructure"** for -1 days
- **Create a new country:**
  - Name: Dominion Sciences
  - Type: Science Ship
  - Authority: Agency
  - Species: Event Target:DombuilderCountry
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Dominion.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - blue
      - black
      - null
      - null
  - Ethos: Event Target:DombuilderCountry
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Remember this as target *"dominion_science_country"*
    - Set country flag *"dominion_science_country_for:@event_target:dombuilderCountry"*
    - Set country flag *"dominion_science_country"*
    - **Set Subject Of:**
      - Who: Event Target:DombuilderCountry
      - Preset: Science Division
    - **The overlord:**
      - Apply modifier **"Science Status Research Bonus"** for -1 days
    - Set country flag *"agency_of:@event_target:dombuilderCountry"*
    - **Create a new fleet:**
      - Name: Dominion Science Services
      - **Settings:**
        - Spawn Debris: **no**
      - **Effect:**
        - Transfer ownership to: Target "dominion science country"
        - **Create a new ship:**
          - Name:
          - Design: Science R&D Station
        - **Set Location:**
          - **Target:** event_target:dom_science_planet
          - +0 Distance
        - Remember this as target *"dominion_science_centre"*
        - Set fleet flag *"dominion_science_centre"*
        - **Target "dominion science country":**
          - Set Custom Capital Location: Event Target:Dominion Science Centre
    - **Create a new leader:**
      - Class: Random Ruler
      - Species: Event Target:DombuilderCountry
      - Name:
      - +1 Skill
    - Establish Communications No Message: Event Target:DombuilderCountry
    - Remove Megastructure: Fromfrom

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `STH_dominion_science_built`
- `agency_of:@event_target:dombuilderCountry`
- `dominion_science_centre`
- `dominion_science_country`
- `dominion_science_country_for:@event_target:dombuilderCountry`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
