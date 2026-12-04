# KDF yo'naD Fleet Headquarters

- **Type:** Megastructure
- **ID:** `STH_kdf_imperial_shipyards`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_kdf_imperial_shipyards](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_kdf_imperial_shipyards)

## Description

The Imperial HQ and Shipyards have served as the Empire's main shipbuilding function for the United Empire and have constructed many of the KDF's most memorable warships.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 720 days
- **Entity:** `kdf_naval_museum_entity`
- **Construction entity:** `kdf_naval_museum_entity`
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

- Graphical Culture: Klingon OR Graphical Culture: Kc Alliance 01
- **None of the following:**
  - **For any country where:**
    - Country flag *"kdf_imperial_master_yards_country"* is set
    - **For any owned fleet where:**
      - Fleet flag *"kdf_shipyards"* is set

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The source:**
  - **None of these:**
    - **For any country where:**
      - Country flag *"kdf_imperial_master_yards_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"kdf_shipyards"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"kdfbuilderCountry"*
- Set star flag *"STH_kdf_imperial_shipyards_built"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Shipyard
  - Set Carrier Flag: Has Imperial Master Yards
  - Remember this globally as target *"has_imperial_master_yards_planet"*
- **If the following is true:**
  - **Target "kdfbuilderCountry":**
    - Country flag *"klingon_empire"* is set OR Country flag *"mirror_klingon_cardassian_alliance"* is set
- **Then do:**
  - **The owner:**
    - Set country flag *"kdf_master_yards"*
  - **Create a new country:**
    - Name: KDF Master Shipyards
    - Type: Shipyard
    - Authority: Agency
    - Species: Event Target:KdfbuilderCountry
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Klingon War Museum.Dds
      - **Background:**
        - Category: Backgrounds
        - File: Circle.Dds
      - **Colors:**
        - red
        - black
        - red
        - null
    - Ethos: Event Target:KdfbuilderCountry
    - Ignore Initial Colony Error: **yes**
    - **Effect:**
      - Remember this as target *"kdf_imperial_master_yards_country"*
      - Set country flag *"kdf_imperial_master_yards_country_for:@event_target:kdfbuilderCountry"*
      - Set country flag *"kdf_imperial_master_yards_country"*
      - **Set Subject Of:**
        - Who: Event Target:KdfbuilderCountry
        - Preset: Naval Shipyard
      - Set country flag *"agency_of:@event_target:kdfbuilderCountry"*
      - **Create a new fleet:**
        - Name: KDF Imperial Master Yards
        - **Settings:**
          - Spawn Debris: **no**
        - **Effect:**
          - Transfer ownership to: Target "kdf imperial master yards country"
          - **Create a new ship:**
            - Name:
            - Design: Klingon War Museum
          - **Create a new ship:**
            - Name:
            - Design: Klingon War Museum
          - **Create a new ship:**
            - Name:
            - Design: Klingon War Museum
          - **Create a new ship:**
            - Name: KDF Yo'NaD HQ
            - Design: Klingon War Museum
          - **Set Location:**
            - **Target:** event_target:has_imperial_master_yards_planet
            - +0 Distance
          - Remember this as target *"kdf_shipyards"*
          - Set fleet flag *"kdf_shipyards"*
          - Set fleet flag *"sth_can_repair_ships"*
          - **Target "kdf imperial master yards country":**
            - Set Custom Capital Location: Event Target:Kdf Shipyards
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

- `STH_kdf_imperial_shipyards_built`
- `agency_of:@event_target:kdfbuilderCountry`
- `kdf_imperial_master_yards_country`
- `kdf_imperial_master_yards_country_for:@event_target:kdfbuilderCountry`
- `kdf_master_yards`
- `kdf_shipyards`
- `sth_can_repair_ships`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
