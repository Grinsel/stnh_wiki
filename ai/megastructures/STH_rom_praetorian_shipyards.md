# Aeihk'aeleir Shipyards

- **Type:** Megastructure
- **ID:** `STH_rom_praetorian_shipyards`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_rom_praetorian_shipyards](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_rom_praetorian_shipyards)

## Description

A major historical Romulan ship building facility, that was responsible for the work done helping the Empire break the warp 7 barrier.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 720 days
- **Entity:** `rom_naval_museum_entity`
- **Construction entity:** `rom_naval_museum_entity`
- **Upgrade From:** none in the data
- **Portrait:** `GFX_megastructure_construction_background`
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

- Is Romulan Tech Empire: **yes**
- **None of these:**
  - Country flag *"STH_rom_praetorian_shipyards_cooldown"* is set
  - Country flag *"voth_theocracy"* is set
  - **For any country where:**
    - Country flag *"rom_praetorian_shipyards_country"* is set
    - **For any owned fleet where:**
      - Fleet flag *"rom_shipyards"* is set

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The source:**
  - **None of these:**
    - **For any country where:**
      - Country flag *"rom_praetorian_shipyards_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"rom_shipyards"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"rombuilderCountry"*
  - Set country flag *"STH_rom_praetorian_shipyards_cooldown"* (25 years)
- Set star flag *"STH_rom_praetorian_shipyards_built"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Shipyard
  - Set Carrier Flag: Has Praetorian Master Yards
  - Remember this globally as target *"has_praetorian_yards_planet"*
- **If the following is true:**
  - **Target "rombuilderCountry":**
    - Country flag *"romulan_star_empire"* is set OR Country flag *"romulan_republic"* is set
- **Then do:**
  - **The owner:**
    - Set country flag *"rom_praetorian_shipyards"*
  - **Create a new country:**
    - Name: Praetorian Master Shipyards
    - Type: Shipyard
    - Authority: Agency
    - Species: Event Target:RombuilderCountry
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Praetorian Naval Museum.Dds
      - **Background:**
        - Category: Backgrounds
        - File: Circle.Dds
      - **Colors:**
        - green
        - black
        - null
        - null
    - Ethos: Event Target:RombuilderCountry
    - Ignore Initial Colony Error: **yes**
    - **Effect:**
      - Remember this as target *"rom_praetorian_shipyards_country"*
      - Set country flag *"rom_praetorian_shipyards_country_for:@event_target:rombuilderCountry"*
      - Set country flag *"rom_praetorian_shipyards_country"*
      - **Set Subject Of:**
        - Who: Event Target:RombuilderCountry
        - Preset: Naval Shipyard
      - Set country flag *"agency_of:@event_target:rombuilderCountry"*
      - **Create a new fleet:**
        - Name: Aeihk'Aeleir Shipyard
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "rom praetorian shipyards country"
          - **Create a new ship:**
            - Name:
            - Design: Praetorian Naval Museum
          - **Create a new ship:**
            - Name:
            - Design: Praetorian Naval Museum
          - **Create a new ship:**
            - Name:
            - Design: Praetorian Naval Museum
          - **Create a new ship:**
            - Name: Aeihk'Aeleir
            - Design: Romulan Recycle Station 01 Entity
          - **Set Location:**
            - **Target:** event_target:has_praetorian_yards_planet
            - +0 Distance
          - Remember this as target *"rom_shipyards"*
          - Set fleet flag *"rom_shipyards"*
          - Set fleet flag *"sth_can_repair_ships"*
          - **Target "rom praetorian shipyards country":**
            - Set Custom Capital Location: Event Target:Rom Shipyards
      - **Create a new leader:**
        - Class: Random Ruler
        - Species: Event Target:RombuilderCountry
        - Name:
        - +3 Skill
      - Establish Communications No Message: Event Target:RombuilderCountry
      - Remove Megastructure: Fromfrom

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `STH_rom_praetorian_shipyards_built`
- `STH_rom_praetorian_shipyards_cooldown`
- `agency_of:@event_target:rombuilderCountry`
- `rom_praetorian_shipyards`
- `rom_praetorian_shipyards_country`
- `rom_praetorian_shipyards_country_for:@event_target:rombuilderCountry`
- `rom_shipyards`
- `sth_can_repair_ships`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
