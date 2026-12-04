# Starfleet Naval Museum

- **Type:** Megastructure
- **ID:** `STH_starfleet_naval_museum_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_starfleet_naval_museum_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_starfleet_naval_museum_0)

## Description

The Starfleet Naval Museum is operated by the civilian 'Starfleet Historical Society' on behalf of Starfleet.

It houses a number of retired starships, preserving the ships of the past for future generations.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 720 days
- **Entity:** `fed_ent_naval_museum_entity`
- **Construction entity:** `fed_ent_naval_museum_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
- **File:** `STH_naval_museum.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +1500 Minerals
  - +75 Unity

## Potential (when it appears as an option)

- Has researched **Light Cruiser Advanced Prototype** OR Is Tng Era:
- Graphical Culture: In Federation OR Graphical Culture: Terran OR Graphical Culture: Confederation OR Is Earth Or Ufp Story Empire:
- Is player-controlled
- **None of the following:**
  - **For any subject where:**
    - **For any owned ship where:**
      - Ship size is **Naval Museum**

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The source:**
  - **None of these:**
    - Country flag *"terran_naval_museum_country"* is set
    - Country flag *"starfleet_naval_museum_country"* is set
    - **For any country where:**
      - Country flag *"starfleet_naval_museum_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"starfleet_naval_museum"* is set
    - **For any country where:**
      - Country flag *"terran_naval_museum_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"starfleet_naval_museum"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"builderCountry"*
- Set star flag *"STH_starfleet_naval_museum_built"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Megastructure
  - Set Carrier Flag: Has Megastructure Museum Ufp
  - Remember this as target *"naval_museum_planet"*
  - Apply modifier **"Has Megastructure"** for -1 days
- **If the following is true:**
  - **Target "builderCountry":**
    - Country flag *"terran_empire"* is set
- **Then do:**
  - **Create a new country:**
    - Name: Imperial Starfleet Historical Agency
    - Type: Naval Museum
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
      - Remember this as target *"starfleet_naval_museum_country"*
      - Set country flag *"naval_museum_country_for:@event_target:builderCountry"*
      - Set country flag *"naval_museum"*
      - Set country flag *"terran_naval_museum_country"*
      - **Set Subject Of:**
        - Who: Event Target:BuilderCountry
        - Preset: Naval Shipyard
      - Set country flag *"agency_of:@event_target:builderCountry"*
      - **Create a new fleet:**
        - Name: Imperial Starfleet Naval Museum
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "starfleet naval museum country"
          - **Create a new ship:**
            - Name:
            - Design: Starfleet Fleet Museum
          - **Create a new ship:**
            - Name:
            - Design: Imperial Starfleet War Museum
          - **Set Location:**
            - **Target:** event_target:naval_museum_planet
            - +0 Distance
          - Remember this as target *"starfleet_naval_museum"*
          - Set fleet flag *"starfleet_naval_museum"*
          - **Target "starfleet naval museum country":**
            - Set Custom Capital Location: Event Target:Starfleet Naval Museum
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
  - **Create a new country:**
    - Name: Earth Historical Agency
    - Type: Naval Museum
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
      - Remember this as target *"confederation_naval_museum_country"*
      - Set country flag *"naval_museum_country_for:@event_target:builderCountry"*
      - Set country flag *"confederation_naval_museum_country"*
      - Set country flag *"naval_museum"*
      - **Set Subject Of:**
        - Who: Event Target:BuilderCountry
        - Preset: Naval Shipyard
      - Set country flag *"agency_of:@event_target:builderCountry"*
      - **Create a new fleet:**
        - Name: Earth Naval Museum
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "confederation naval museum country"
          - **Create a new ship:**
            - Name:
            - Design: Starfleet Fleet Museum
          - **Create a new ship:**
            - Name:
            - Design: Imperial Starfleet War Museum
          - **Set Location:**
            - **Target:** event_target:naval_museum_planet
            - +0 Distance
          - Remember this as target *"confederation_naval_museum"*
          - Set fleet flag *"confederation_naval_museum"*
          - **Target "confederation naval museum country":**
            - Set Custom Capital Location: Event Target:Confederation Naval Museum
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
  - **Create a new country:**
    - Name: Starfleet Historical Society
    - Type: Naval Museum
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
      - Remember this as target *"starfleet_naval_museum_country"*
      - Set country flag *"naval_museum_country_for:@event_target:builderCountry"*
      - Set country flag *"starfleet_naval_museum_country"*
      - Set country flag *"naval_museum"*
      - **Set Subject Of:**
        - Who: Event Target:BuilderCountry
        - Preset: Naval Shipyard
      - Set country flag *"agency_of:@event_target:builderCountry"*
      - **Create a new fleet:**
        - Name: Starfleet Naval Museum
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "starfleet naval museum country"
          - **Create a new ship:**
            - Name:
            - Design: Starfleet Fleet Museum
          - **Create a new ship:**
            - Name:
            - Design: Starfleet Naval Museum
          - **Set Location:**
            - **Target:** event_target:naval_museum_planet
            - +0 Distance
          - Remember this as target *"starfleet_naval_museum"*
          - Set fleet flag *"starfleet_naval_museum"*
          - **Target "starfleet naval museum country":**
            - Set Custom Capital Location: Event Target:Starfleet Naval Museum
      - **Create a new leader:**
        - Class: Random Ruler
        - Species: Event Target:BuilderCountry
        - Name:
        - +3 Skill
      - Establish Communications No Message: Event Target:BuilderCountry
      - Remove Megastructure: Fromfrom

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `STH_starfleet_naval_museum_built`
- `agency_of:@event_target:builderCountry`
- `confederation_naval_museum`
- `confederation_naval_museum_country`
- `naval_museum`
- `naval_museum_country_for:@event_target:builderCountry`
- `starfleet_naval_museum`
- `starfleet_naval_museum_country`
- `terran_naval_museum_country`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
