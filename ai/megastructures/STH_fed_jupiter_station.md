# Starfleet Science Station

- **Type:** Megastructure
- **ID:** `STH_fed_jupiter_station`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_fed_jupiter_station](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_fed_jupiter_station)

## Description

The Science Station is the centre of scientific research and R&D for Starfleet, where the best and brightest scientific minds work on exciting new projects.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 800 days
- **Entity:** `federation_jupiter_station_entity`
- **Construction entity:** `federation_research_station_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_jupiter_station_background`
- **File:** `STH_science.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +50 Duranium Plates
  - +1000 Minerals
  - +35 Unity
  - +100 Alloys
- **Upkeep:**
  - +15 Energy Credits

## Potential (when it appears as an option)

- Has researched **Advanced Scientific Method**
- **Any one of:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"united_earth"* is set
  - Country flag *"terran_empire"* is set
  - Country flag *"confederacy_of_earth"* is set
  - Graphical Culture: In Federation
  - Graphical Culture: Terran
  - Graphical Culture: Confederation
- **None of these:**
  - **For any country where:**
    - Country flag *"starfleet_science_country"* is set
    - **For any owned fleet where:**
      - Fleet flag *"starfleet_science_station"* is set
  - **For any country where:**
    - Country flag *"terran_science_country"* is set
    - **For any owned fleet where:**
      - Fleet flag *"imperial_science_station"* is set

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **None of the following:**
  - **Any System Planet:**
    - **Is Surveyed:**
      - Who: Prev.From
      - Status: **no**
- **The source:**
  - **None of these:**
    - **For any country where:**
      - Country flag *"starfleet_science_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"starfleet_science_station"* is set
    - **For any country where:**
      - Country flag *"terran_science_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"imperial_science_station"* is set
    - **For any country where:**
      - Country flag *"confederation_science_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"confederation_science_station"* is set

## On Build Complete (what happens when finished)

- Set star flag *"jupiter_science_built"*
- **The source:**
  - Remember this as target *"owner"*
- **The source:**
  - Remember this as target *"builderCountry"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Science Centre
  - Set Carrier Flag: Has Starfleet Science
  - Remember this globally as target *"starfleet_science_planet"*
- Remember this as target *"solar_system"*
- **The source:**
  - Set country flag *"jupiter_station_built"*
- **The source's source:**
  - **Rename:**
    - Key: \[fromfrom.planet.GetName\] Station
    - Variable String: \[Fromfrom.Planet.GetName\]
- **If the following is true:**
  - **Target "builderCountry":**
    - Country flag *"terran_empire"* is set
- **Then do:**
  - **The owner:**
    - Set country flag *"terran_jupiter_station"*
  - **Create a new country:**
    - Name: Imperial Science Service
    - Type: Science Ship
    - Authority: Agency
    - Species: Event Target:BuilderCountry
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Starfleet Naval Museum.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - red
        - black
        - null
        - null
    - Ethos: Event Target:BuilderCountry
    - Ignore Initial Colony Error: **yes**
    - **Effect:**
      - Remember this as target *"imperial_science_country"*
      - Set country flag *"imperial_science_country_for:@event_target:builderCountry"*
      - Set country flag *"terran_science_country"*
      - **Set Subject Of:**
        - Who: Event Target:BuilderCountry
        - Preset: Science Division
      - Set country flag *"agency_of:@event_target:builderCountry"*
      - **Create a new fleet:**
        - Name: Imperial Science Directorate
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "imperial science country"
          - **Create a new ship:**
            - Name:
            - Design: Jupiter Science Station
          - **Set Location:**
            - **Target:** event_target:starfleet_science_planet
            - +0 Distance
          - Remember this as target *"imperial_science_station"*
          - Set fleet flag *"imperial_science_station"*
          - **Target "imperial science country":**
            - Set Custom Capital Location: Event Target:Imperial Science Station
      - **Create a new leader:**
        - Class: Random Ruler
        - Species: Event Target:BuilderCountry
        - Name:
        - +3 Skill
      - Establish Communications No Message: Event Target:BuilderCountry
      - Remove Megastructure: Fromfrom
- **If the following is true:**
  - **Target "builderCountry":**
    - Country flag *"confederacy_of_earth"* is set
- **Then do:**
  - **The owner:**
    - Set country flag *"confederation_jupiter_station"*
  - **Create a new country:**
    - Name: Humanity First Science Service
    - Type: Science Ship
    - Authority: Agency
    - Species: Event Target:BuilderCountry
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Starfleet Naval Museum.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - red
        - black
        - null
        - null
    - Ethos: Event Target:BuilderCountry
    - Ignore Initial Colony Error: **yes**
    - **Effect:**
      - Remember this as target *"confederation_science_country"*
      - Set country flag *"confederation_science_country_for:@event_target:builderCountry"*
      - Set country flag *"confederation_science_country"*
      - **Set Subject Of:**
        - Who: Event Target:BuilderCountry
        - Preset: Science Division
      - Set country flag *"agency_of:@event_target:builderCountry"*
      - **Create a new fleet:**
        - Name: Confederacy Science Directorate
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "confederation science country"
          - **Create a new ship:**
            - Name:
            - Design: Jupiter Science Station
          - **Set Location:**
            - **Target:** event_target:starfleet_science_planet
            - +0 Distance
          - Remember this as target *"confederation_science_station"*
          - Set fleet flag *"confederation_science_station"*
          - **Target "confederation science country":**
            - Set Custom Capital Location: Event Target:Confederation Science Station
      - **Create a new leader:**
        - Class: Random Ruler
        - Species: Event Target:BuilderCountry
        - Name:
        - +3 Skill
      - Establish Communications No Message: Event Target:BuilderCountry
      - Remove Megastructure: Fromfrom
- **Otherwise, if:**
  - **Target "builderCountry":**
    - Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set OR Country flag *"united_human_remnant"* is set OR Country flag *"terra_prime"* is set
- **Then do:**
  - **The owner:**
    - Set country flag *"starfleet_jupiter_station"*
  - **Create a new country:**
    - Name: Starfleet Science And Engineering Division
    - Type: Science Ship
    - Authority: Agency
    - Species: Event Target:BuilderCountry
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Starfleet Naval Museum.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - dark_blue
        - teal
        - null
        - null
    - Ethos: Event Target:BuilderCountry
    - Ignore Initial Colony Error: **yes**
    - **Effect:**
      - Remember this as target *"starfleet_science_country"*
      - Set country flag *"starfleet_science_country_for:@event_target:builderCountry"*
      - Set country flag *"starfleet_science_country"*
      - **Set Subject Of:**
        - Who: Event Target:BuilderCountry
        - Preset: Science Division
      - **The overlord:**
        - Apply modifier **"Science Status Research Bonus"** for -1 days
      - Set country flag *"agency_of:@event_target:builderCountry"*
      - **Create a new fleet:**
        - Name: Starfleet Jupiter Class Science Station
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "starfleet science country"
          - **Create a new ship:**
            - Name: Jupiter Station
            - Design: Jupiter Science Station
          - **Set Location:**
            - **Target:** event_target:starfleet_science_planet
            - +0 Distance
          - Remember this as target *"starfleet_science_centre"*
          - Set fleet flag *"starfleet_science_station"*
          - **Target "starfleet science country":**
            - Set Custom Capital Location: Event Target:Starfleet Science Centre
      - **Create a new leader:**
        - Class: Random Ruler
        - Species: Event Target:BuilderCountry
        - Name:
        - +3 Skill
      - Establish Communications No Message: Event Target:BuilderCountry
      - Remove Megastructure: Fromfrom

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `agency_of:@event_target:builderCountry`
- `confederation_jupiter_station`
- `confederation_science_country`
- `confederation_science_country_for:@event_target:builderCountry`
- `confederation_science_station`
- `imperial_science_country_for:@event_target:builderCountry`
- `imperial_science_station`
- `jupiter_science_built`
- `jupiter_station_built`
- `starfleet_jupiter_station`
- `starfleet_science_country`
- `starfleet_science_country_for:@event_target:builderCountry`
- `starfleet_science_station`
- `terran_jupiter_station`
- `terran_science_country`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
