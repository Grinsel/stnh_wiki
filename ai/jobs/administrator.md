# Administrator

- **Type:** Job
- **ID:** `administrator`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=administrator](https://www.stnewhorizons.org/economy.html?tab=jobs&select=administrator)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_administrator`
- **File:** `STH_ruler_jobs.txt`

## Description

Administrators are in charge of large swathes of population, and often control entire continents.

## Resources

What this job produces and consumes:

- Category: Administrator Jobs
- **Produces:**
  - **Trigger:**
    - Job Is Betazoid: **no**
    - Job Is Voth: **no**
    - Job Is Tamar: **no**
    - Job Is Romulan: **no**
    - Job Is Trill: **no**
    - Job Is Sheliak: **no**
  - +3 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +3

## Modifiers

- **Country Modifier:**
  - +0% Empire Size from Districts
  - +0.25 Leader Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +600 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`
- **Triggered Country Modifier:**
  - **Potential:**
    - Job Is Hirogen: **yes**
  - +0.275 Naval Capacity

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:
- **Less likely (x0.01)** if Has trait **Ketracel-White Addiction**
- **More likely (x10)** if
  - **The species:**
    - Species flag *"skilled_administrator"* is set

## Provided by (10)

Buildings, districts and deposits whose modifiers add this job (`job_administrator_add`):

### Buildings (10)

- [Citadel of Elders](https://www.stnewhorizons.org/ai/buildings/building_city_ship_capital_5.md) (`building_city_ship_capital_5`): +600 (planet modifier)
- [Trill Science Ministry](https://www.stnewhorizons.org/ai/buildings/building_galactic_institute_TRI.md) (`building_galactic_institute_TRI`): +50 (planet modifier)
- [Circle of Science](https://www.stnewhorizons.org/ai/buildings/building_galactic_institute_VOT.md) (`building_galactic_institute_VOT`): +100 (planet modifier)
- [Imperial Museum](https://www.stnewhorizons.org/ai/buildings/building_museum_2.md) (`building_museum_2`): +100 (planet modifier)
- [Alpha Hunter Dome](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_hirogen.md) (`building_naval_HQ_1_hirogen`): +100 (planet modifier)
- [Central Museum](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_hurq_2.md) (`building_religious_capital_hurq_2`): +600 (planet modifier)
- [Imperial Museum](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_hurq_3.md) (`building_religious_capital_hurq_3`): +600 (planet modifier)
- [Central Museum Complex](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_hurq_4.md) (`building_religious_capital_hurq_4`): +600 (planet modifier)
- [Planetary Supercomputer](https://www.stnewhorizons.org/ai/buildings/building_supercomputer_1.md) (`building_supercomputer_1`): +200 (planet modifier)
- [Hunter's Cabin](https://www.stnewhorizons.org/ai/buildings/building_wilderness_capital_2.md) (`building_wilderness_capital_2`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
