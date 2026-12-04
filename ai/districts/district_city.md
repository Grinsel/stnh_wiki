# City

- **Type:** District
- **ID:** `district_city`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_city](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_city)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **File:** `sth_01_housing_districts.txt`

## Description

A city is a large settlement with extensive systems for housing, transportation, sanitation, utilities, land use, and communication.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +100 Minerals
- **Upkeep:**
  - +1 Energy Credits

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +2500 Housing
  - +12 Pc Continental Max Buildings Add

## Potential

Conditions for the district to be available on a planet (`potential`):

- **Any one of:**
  - **Not:** The owner exists
  - **All of:**
    - The owner exists
    - **The owner:**
      - **Any one of:**
        - Is a regular empire
        - Country type is **Primitive** AND Is not a Hive Mind
- Uses District Set: Standard
- **Any one of:**
  - Planet class is **Class M-O (Temperate)**
  - Planet class is **Class M-P (Polar)**
  - Planet class is **Class M-H (Torrid)**
  - Planet class is **Class M (Alpine)**
  - Planet class is **Class O (Pelagic)**
  - Planet class is **Class M (Gaia)**
  - Has Carrier Flag: Weytahn Terraforming Stage 3
- **Any one of:**
  - **All of:**
    - The owner exists
    - **The owner:**
      - Is AI-controlled
    - **None of these:**
      - Has Carrier Flag: Pjem Planet
      - Has Carrier Flag: Boreth Planet
      - Has Carrier Flag: Sol Earth Luna
      - Has active modifier **P'Jem**
      - Has active modifier **Class Z (Tidal)**
      - Has active modifier **Remus Biodomes**
  - **None of these:**
    - Has active modifier **Penal Colony**
    - Has active modifier **Thrall-World**
    - Has active modifier **Religious Colony**
    - Has active modifier **University Planet**
    - Has active modifier **Embassy World**
    - Has active modifier **Museum World**
    - Has active modifier **Resort World**
    - Has active modifier **Hunting World**
    - Has Carrier Flag: Pjem Planet
    - Has Carrier Flag: Boreth Planet
    - Has Carrier Flag: Sol Earth Luna
    - Has active modifier **P'Jem**
    - Has active modifier **Class Z (Tidal)**
    - Has active modifier **Remus Biodomes**

## Allow

Conditions that must be met to build it (`allow`):

- **Any one of:**
  - **All of:**
    - The owner exists
    - **The owner:**
      - Is AI-controlled
      - **Not:** Country flag *"machine_race"* is set
    - **None of these:**
      - Has Carrier Flag: Pjem Planet
      - Has Carrier Flag: Boreth Planet
      - Has Carrier Flag: Sol Earth Luna
      - Has active modifier **P'Jem**
      - Has active modifier **Class Z (Tidal)**
      - Has active modifier **Remus Biodomes**
  - **None of these:**
    - Has active modifier **Penal Colony**
    - Has active modifier **Thrall-World**
    - Has active modifier **Religious Colony**
    - Has active modifier **University Planet**
    - Has active modifier **Embassy World**
    - Has active modifier **Museum World**
    - Has active modifier **Resort World**
    - Has active modifier **Hunting World**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Country flag *"machine_race"* is set

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
