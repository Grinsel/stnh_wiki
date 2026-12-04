# Bio-Habitat

- **Type:** Megastructure
- **ID:** `STH_bio_habitat_0`
- **Listed in:** [Megastructures > STNH megastructures](https://www.stnewhorizons.org/ai/megastructures/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_bio_habitat_0](https://www.stnewhorizons.org/economy.html?tab=megastructures&select=STH_bio_habitat_0)

## Description

Growing a Habitat lets us expand our influence and provides housing for our people.

## Stats

- **Origin:** STNH (shown on the wiki page by default)
- **Build Time:** 900 days
- **Construction entity:** `hirogen_01_orbital_habitat_entity`
- **Upgrade From:** none in the data
- **File:** `STH_undine_habitat.txt`

## Prerequisites

No technology prerequisites in the data.

## Resources (cost, upkeep, production)

- Category: Megastructures
- **Cost:**
  - +1000 Alloys
  - +5000 Food
  - +2000 Trained Officers
  - +500 Unity

## Potential (when it appears as an option)

- Country flag *"undine_vanguard"* is set
- Has researched **Solar Reef Scale Biomass Production**

## Possible (conditions to build)

- starbase exists
- Is Inside Border: From

## On Build Complete (what happens when finished)

- **Spawn Planet:**
  - Class: Class BIO (Bio-Habitat)
  - Location: Fromfrom.Planet
  - Orbit Location: **yes**
  - +45 Orbit Angle Offset
  - +15 Orbit Distance Offset
  - `size = 12`
  - Has Ring: **no**
  - **Init Effect:**
    - **The source's source:**
      - **Rename:**
        - Key: \[prev.solar_system.GetName\] Habitat Complex
        - Variable String: \[FROM.From.Planet.GetName\]
    - **Set Planet Entity:**
      - Entity: Orbital Habitat Entity
      - Graphical Culture: Undine 01
    - **Set Surveyed:**
      - Surveyed: **yes**
      - Surveyor: FROM
    - Clear Blockers: **yes**
    - Set Carrier Flag: Megastructure
    - Set Carrier Flag: Habitat
- **The source's source -> The planet:**
  - Set Carrier Flag: Has Megastructure
  - Apply modifier **"Has Megastructure"** for -1 days
- Remove Megastructure: Fromfrom

---

[Megastructures index](https://www.stnewhorizons.org/ai/megastructures/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
