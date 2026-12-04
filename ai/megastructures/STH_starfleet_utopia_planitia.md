# Utopia Planitia Fleet Yards

- **Type:** Megastructure
- **ID:** `STH_starfleet_utopia_planitia`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_starfleet_utopia_planitia](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_starfleet_utopia_planitia)

## Description

A key Starfleet vessel construction and design facility. The facility included several large drafting rooms for starship design and planetary facilities on the surface of Mars.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 720 days
- **Entity:** `federation_utopia_01_entity`
- **Construction entity:** `fed_ent_naval_museum_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_utopia_planitia_background`
- **File:** `STH_shipyards.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +500 Minerals
  - +150 Alloys
  - +200 Energy Credits
  - +35 Unity

## Modifiers (effects while it exists)

- **Station Modifier:**
  - +5 Shipyard Capacity
  - +33% Shipyard Build Speed
  - -25% Shipyard Build Cost

## Potential (when it appears as an option)

- Is Tng Era: OR Country flag *"starfleet_utopia_planitia_available"* is set
- **Any one of:**
  - **For any owned planet where:**
    - Has Carrier Flag: Sol Mars
  - **For any owned planet where:**
    - Has Carrier Flag: Sol Earth
  - **For any owned planet where:**
    - Has Carrier Flag: Sol Earth Luna
  - **For any owned planet where:**
    - Has Carrier Flag: New Montana
  - **For any owned planet where:**
    - Has Carrier Flag: Planet Vulcan
  - **For any owned planet where:**
    - Has Carrier Flag: Planet Tellar
  - **For any owned planet where:**
    - Has Carrier Flag: Planet Andoria
  - **For any owned planet where:**
    - Has Carrier Flag: Mars Utopia Planitia
  - **For any owned planet where:**
    - Has building **Naval Supply Depot**
- Graphical Culture: In Federation OR Graphical Culture: Terran OR Graphical Culture: Confederation OR Is Earth Or Ufp Story Empire:
- **None of these:**
  - **For any country where:**
    - Country flag *"starfleet_utopia_planetia_country"* is set
    - **For any owned fleet where:**
      - Fleet flag *"starfleet_utopia_planetia"* is set
  - **For any country where:**
    - Country flag *"terran_utopia_shipyards_country"* is set
    - **For any owned fleet where:**
      - Fleet flag *"imperial_shipyards"* is set
- **For any owned planet where:**
  - Is owned by The root scope
- Is player-controlled

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The source:**
  - **None of these:**
    - **For any country where:**
      - Country flag *"starfleet_utopia_planetia_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"starfleet_utopia_planetia"* is set
    - **For any country where:**
      - Country flag *"terran_utopia_shipyards_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"imperial_shipyards"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"builderCountry"*
- Set star flag *"STH_starfleet_imperial_shipyards_built"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Shipyard
  - Set Carrier Flag: Has Utopia Planitia
  - Remember this globally as target *"utopia_planitia_planet"*
- **If the following is true:**
  - **Target "builderCountry":**
    - Country flag *"terran_empire"* is set
- **Then do:**
  - **The owner:**
    - Set country flag *"terran_utopia_planitia"*
  - **Create a new country:**
    - Name: Imperial Starfleet Ship Yards
    - Type: Shipyard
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
      - Remember this as target *"imperial_shipyards_country"*
      - Set country flag *"imperial_utopia_planetia_country_for:@event_target:builderCountry"*
      - Set country flag *"terran_utopia_shipyards_country"*
      - **Set Subject Of:**
        - Who: Event Target:BuilderCountry
        - Preset: Naval Shipyard
      - Set country flag *"agency_of:@event_target:builderCountry"*
      - **Create a new fleet:**
        - Name: Imperial Starfleet Ship Yards
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "imperial shipyards country"
          - **Create a new ship:**
            - Name:
            - Design: Imperial Starfleet War Museum
          - **Create a new ship:**
            - Name:
            - Design: Imperial Starfleet War Museum
          - **Create a new ship:**
            - Name:
            - Design: Imperial Starfleet War Museum
          - **Set Location:**
            - **Target:** event_target:utopia_planitia_planet
            - +0 Distance
          - Remember this as target *"imperial_shipyards"*
          - Set fleet flag *"imperial_shipyards"*
          - Set fleet flag *"sth_can_repair_ships"*
          - **Target "imperial shipyards country":**
            - Set Custom Capital Location: Event Target:Imperial Shipyards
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
    - Set country flag *"confederation_utopia_planitia"*
  - **Create a new country:**
    - Name: Confederation Corp Ship Yards
    - Type: Shipyard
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
        - red
        - null
    - Ethos: Event Target:BuilderCountry
    - Ignore Initial Colony Error: **yes**
    - **Effect:**
      - Remember this as target *"confederation_shipyards_country"*
      - Set country flag *"confederation_utopia_planetia_country_for:@event_target:builderCountry"*
      - Set country flag *"confederation_utopia_shipyards_country"*
      - **Set Subject Of:**
        - Who: Event Target:BuilderCountry
        - Preset: Naval Shipyard
      - Set country flag *"agency_of:@event_target:builderCountry"*
      - **Create a new fleet:**
        - Name: Confederation Corp Ship Yards
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "confederation shipyards country"
          - **Create a new ship:**
            - Name:
            - Design: Imperial Starfleet War Museum
          - **Create a new ship:**
            - Name:
            - Design: Imperial Starfleet War Museum
          - **Create a new ship:**
            - Name:
            - Design: Imperial Starfleet War Museum
          - **Set Location:**
            - **Target:** event_target:utopia_planitia_planet
            - +0 Distance
          - Remember this as target *"confederation_shipyards"*
          - Set fleet flag *"confederation_shipyards"*
          - Set fleet flag *"sth_can_repair_ships"*
          - **Target "confederation shipyards country":**
            - Set Custom Capital Location: Event Target:Confederation Shipyards
      - **Create a new leader:**
        - Class: Random Ruler
        - Species: Event Target:BuilderCountry
        - Name:
        - +3 Skill
      - Establish Communications No Message: Event Target:BuilderCountry
      - Remove Megastructure: Fromfrom
- **Otherwise, if:**
  - **Target "builderCountry":**
    - Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set OR Country flag *"united_human_remnant"* is set OR Country flag *"terra_prime"* is set OR Graphical Culture: In Federation
    - **None of these:**
      - Graphical Culture: Confederation
      - Graphical Culture: Terran
- **Then do:**
  - **The owner:**
    - Set country flag *"starfleet_utopia_planitia"*
  - **Create a new country:**
    - Name: Starfleet Utopia Planitia Ship Yards
    - Type: Shipyard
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
        - blue
        - black
        - null
        - null
    - Ethos: Event Target:BuilderCountry
    - Ignore Initial Colony Error: **yes**
    - **Effect:**
      - Remember this as target *"starfleet_utopia_planetia_country"*
      - Set country flag *"starfleet_utopia_planetia_country_for:@event_target:builderCountry"*
      - Set country flag *"starfleet_utopia_planetia_country"*
      - Set country flag *"starfleet_utopia_planitia"*
      - **Set Subject Of:**
        - Who: Event Target:BuilderCountry
        - Preset: Naval Shipyard
      - Set country flag *"agency_of:@event_target:builderCountry"*
      - **Create a new fleet:**
        - Name: Starfleet Utopia Planitia Ship Yards
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "starfleet utopia planetia country"
          - **Create a new ship:**
            - Name:
            - Design: Starfleet Naval Museum
          - **Create a new ship:**
            - Name:
            - Design: Starfleet Naval Museum
          - **Create a new ship:**
            - Name:
            - Design: Starfleet Naval Museum
          - **Create a new ship:**
            - Name: McKinley Station
            - Design: McKinley Station Repair Facility
          - **Set Location:**
            - **Target:** event_target:utopia_planitia_planet
            - +10 Distance
          - Remember this as target *"starfleet_utopia_planetia"*
          - Set fleet flag *"starfleet_utopia_planetia"*
          - Set fleet flag *"sth_can_repair_ships"*
          - **Target "starfleet utopia planetia country":**
            - Set Custom Capital Location: Event Target:Starfleet Utopia Planetia
      - **Create a new leader:**
        - Class: Random Ruler
        - Species: Event Target:BuilderCountry
        - Name:
        - +3 Skill
      - Establish Communications No Message: Event Target:BuilderCountry

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `STH_starfleet_imperial_shipyards_built`
- `agency_of:@event_target:builderCountry`
- `confederation_shipyards`
- `confederation_utopia_planetia_country_for:@event_target:builderCountry`
- `confederation_utopia_planitia`
- `confederation_utopia_shipyards_country`
- `imperial_shipyards`
- `imperial_utopia_planetia_country_for:@event_target:builderCountry`
- `starfleet_utopia_planetia`
- `starfleet_utopia_planetia_country`
- `starfleet_utopia_planetia_country_for:@event_target:builderCountry`
- `starfleet_utopia_planitia`
- `sth_can_repair_ships`
- `terran_utopia_planitia`
- `terran_utopia_shipyards_country`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
