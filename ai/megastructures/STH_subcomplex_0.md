# Subcomplex

- **Type:** Megastructure
- **ID:** `STH_subcomplex_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_subcomplex_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_subcomplex_0)

## Description

Subcomplexes are permanent support facilities, consisting of analysis nodes, construction facilities, and coordination hubs.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 720 days
- **Construction entity:** `borg_01_orbital_station_core_entity`
- **Upgrade From:** none in the data
- **File:** `STH_subcomplex.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +1000 Minerals
  - +500 Supplies
  - +25 Unity

## Potential (when it appears as an option)

- Is Assimilator Tech: **yes**
- Has Active Tradition: Mega-Structure Assimilation OR Is AI-controlled

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From

## On Build Complete (what happens when finished)

- Set star flag *"starbase_built"*
- Remember this as target *"solar_system"*
- **Spawn Planet:**
  - Class: Subcomplex
  - Location: Fromfrom.Planet
  - Orbit Location: **yes**
  - +45 Orbit Angle Offset
  - +0 Orbit Distance Offset
  - `size = 5`
  - Has Ring: **no**
  - **Init Effect:**
    - **Set Planet Entity:**
      - Entity: Orbital Habitat Entity
      - Graphical Culture: From
    - **Set Surveyed:**
      - Surveyed: **yes**
      - Surveyor: FROM
    - Transfer ownership to: The source
    - Clear Deposits: **yes**
    - **Create Pop Group:**
      - Species: From
    - **The newly created fleet:**
      - Set fleet flag *"starbase_megastructure"*
    - **FROM:**
      - Remember this as target *"buildingCountry"*
      - Set variable *"subcomplex_code"* = 0
      - **For every owned planet:**
        - **Where:**
          - Planet class is **Subcomplex**
        - **Target "buildingCountry":**
          - Set variable *"subcomplex_code"* = 1
    - **Set Localization Number Flags:**
      - Scope: Planet
      - Var Name: From.Subcomplex Code
      - Loc Prefix: Subcomplex
    - **Rename:**
      - Key: Borg Subcomplex
      - Variable String: \[This.SubcomplexTensDigit\]
      - Variable String: \[This.SubcomplexOnesDigit\]
    - Set Carrier Flag: Megastructure
    - Set Carrier Flag: Starbase Megastructure Planet
    - Demolish: **Field Headquarters**
    - Build: **Local Node**
- Remove Megastructure: Fromfrom

## 3D Model

The wiki page has a 3D model viewer for this megastructure, with these faction variants:

- `generic`

## Flags set

Flags that this megastructure's scripts set (useful to find events that check them):

- `starbase_built`
- `starbase_megastructure`

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
