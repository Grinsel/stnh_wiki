# Praetorian Naval Museum

- **Type:** Megastructure
- **ID:** `STH_praetorian_naval_museum_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_praetorian_naval_museum_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_praetorian_naval_museum_0)

## Description

The Praetorian Naval Museum stores the designs of vessels from stories of old, where proud Romulans forged the Star Empire.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 720 days
- **Entity:** `rom_naval_museum_entity`
- **Construction entity:** `rom_naval_museum_entity`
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

- Has researched **Advanced Warbird Prototype**
- Is Romulan Tech Empire: **yes**
- Is player-controlled

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From
- **The source:**
  - **Not:** Country flag *"praetorian_naval_museum_country"* is set

## On Build Complete (what happens when finished)

- **The source:**
  - Remember this as target *"builderCountry"*
- Set star flag *"STH_praetorian_naval_museum_built"*
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Megastructure
  - Set Carrier Flag: Has Megastructure Museum Rom
  - Remember this as target *"naval_museum_planet"*
  - Apply modifier **"Has Megastructure"** for -1 days
- **Create a new country:**
  - Name: Praetorian Naval Museum
  - Type: Naval Museum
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
    - Remember this as target *"praetorian_naval_museum_country"*
    - Set country flag *"naval_museum_country_for:@event_target:builderCountry"*
    - Set country flag *"praetorian_naval_museum_country"*
    - Set country flag *"naval_museum"*
    - **Set Subject Of:**
      - Who: Event Target:BuilderCountry
      - Preset: Preset Agency
    - Set country flag *"agency_of:@event_target:builderCountry"*
    - **Create a new fleet:**
      - Name: Praetorian Naval Museum
      - **Settings:**
        - Spawn Debris: **no**
      - **Effect:**
        - Transfer ownership to: Target "praetorian naval museum country"
        - **Create a new ship:**
          - Name:
          - Design: Praetorian Naval Museum
        - **Set Location:**
          - **Target:** event_target:naval_museum_planet
          - +0 Distance
        - Remember this as target *"praetorian_naval_museum"*
        - Set fleet flag *"praetorian_naval_museum"*
        - **Target "praetorian naval museum country":**
          - Set Custom Capital Location: Event Target:Praetorian Naval Museum
    - **Create a new leader:**
      - Class: Random Ruler
      - Species: Event Target:BuilderCountry
      - Name:
      - +3 Skill
    - Establish Communications No Message: Event Target:BuilderCountry
    - Remove Megastructure: Fromfrom

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `STH_praetorian_naval_museum_built`
- `agency_of:@event_target:builderCountry`
- `naval_museum`
- `naval_museum_country_for:@event_target:builderCountry`
- `praetorian_naval_museum`
- `praetorian_naval_museum_country`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
