# Klingon War Museum

- **Type:** Megastructure
- **ID:** `STH_klingon_war_museum_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_klingon_war_museum_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_klingon_war_museum_0)

## Description

The Klingon War Museum stores the designs of vessels from stories of old, where ancient warriors sought out battle.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 720 days
- **Entity:** `kdf_naval_museum_entity`
- **Construction entity:** `kdf_naval_museum_entity`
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

- Has researched **The D5 Project**
- Country flag *"klingon_empire"* is set
- Is player-controlled

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The source:**
  - **Not:** Country flag *"klingon_war_museum_country"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"builderCountry"*
- Set star flag *"STH_klingon_war_museum_built"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Megastructure
  - Set Carrier Flag: Has Megastructure Museum Kdf
  - Remember this as target *"naval_museum_planet"*
  - Apply modifier **"Has Megastructure"** for -1 days
- **Create a new country:**
  - Name: Wo' NoH 'AngweD
  - Type: Naval Museum
  - Authority: Agency
  - Species: Event Target:BuilderCountry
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
  - Ethos: Event Target:BuilderCountry
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Remember this as target *"klingon_war_museum_country"*
    - Set country flag *"naval_museum_country_for:@event_target:builderCountry"*
    - Set country flag *"klingon_war_museum_country"*
    - Set country flag *"naval_museum"*
    - **Set Subject Of:**
      - Who: Event Target:BuilderCountry
      - Preset: Preset Agency
    - Set country flag *"agency_of:@event_target:builderCountry"*
    - **Create a new fleet:**
      - Name: Wo' NoH 'AngweD
      - **Settings:**
        - Spawn Debris: **no**
      - **Effect:**
        - Transfer ownership to: Target "klingon war museum country"
        - **Create a new ship:**
          - Name: Klingon War Museum
          - Design: Klingon War Museum
        - **Set Location:**
          - **Target:** event_target:naval_museum_planet
          - +0 Distance
        - Remember this as target *"klingon_war_museum"*
        - Set fleet flag *"klingon_war_museum"*
        - **Target "klingon war museum country":**
          - Set Custom Capital Location: Event Target:Klingon War Museum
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

- `STH_klingon_war_museum_built`
- `agency_of:@event_target:builderCountry`
- `klingon_war_museum`
- `klingon_war_museum_country`
- `naval_museum`
- `naval_museum_country_for:@event_target:builderCountry`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
