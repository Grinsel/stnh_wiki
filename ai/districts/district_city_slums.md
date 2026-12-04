# Slums

- **Type:** District
- **ID:** `district_city_slums`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_city_slums](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_city_slums)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **File:** `sth_01_housing_districts.txt`

## Description

Simple housing blocks make up the accomodation in the slums, with many units falling into disrepair almost immediately.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +50 Minerals

## Modifiers

- **Planet Modifier:**
  - +800 Housing
  - +10 Crime
- **Triggered Planet Modifier:**
  - **Modifier:**
    - +100% Building Build Speed
  - Mult: Planet.Modifier:Planet District Build Speed

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Is not a Machine Empire
  - Is Assimilator Tech: **no**
  - Is Undine Empire: **no**
- Has Slums City District: **yes**

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
