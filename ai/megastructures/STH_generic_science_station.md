# Science R&D Station

- **Type:** Megastructure
- **ID:** `STH_generic_science_station`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_generic_science_station](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_generic_science_station)

## Description

The Science Station is the centre of our scientific research and R&D, where the best and brightest scientific minds work on exciting new projects.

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
- **Produces:**
  - +45 Physics Research
  - +45 Engineering Research
  - +45 Society Research

## Potential (when it appears as an option)

- Has researched **Advanced Scientific Method**
- **None of these:**
  - Country flag *"the_dominion"* is set
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"united_earth"* is set
  - Country flag *"terran_empire"* is set
  - Country flag *"confederacy_of_earth"* is set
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
  - **Not:** Country flag *"STH_generic_science_station"* is set

## On Build Complete (what happens when finished)

- Set star flag *"kdf_science_built"*
- **The source:**
  - Remember this as target *"owner"*
- Remember this as target *"solar_system"*
- **The source:**
  - Set country flag *"STH_generic_science_station"*
- **The source's source:**
  - **Rename:**
    - Key: \[fromfrom.planet.GetName\] Station
    - Variable String: \[Fromfrom.Planet.GetName\]

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `STH_generic_science_station`
- `kdf_science_built`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
