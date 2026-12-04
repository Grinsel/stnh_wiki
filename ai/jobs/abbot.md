# Abbot

- **Type:** Job
- **ID:** `abbot`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=abbot](https://www.stnewhorizons.org/economy.html?tab=jobs&select=abbot)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_high_priest`
- **File:** `STH_jobs.txt`

## Description

Leading the population on religious worlds, Abbots often have a large amount of influence.

## Resources

What this job produces and consumes:

- Category: Priest Jobs
- **Produces:**
  - +5.5 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +5.5

## Modifiers

- **Country Modifier:**
  - +0% Empire Size from Districts
  - +0.25 Leader Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +1000 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Shackled Holo: **no**
- **Not:** Is Materialist Pop Group:

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:
- **More likely (x1.2)** if Is Spiritual Pop:

## Provided by (9)

Buildings, districts and deposits whose modifiers add this job (`job_abbot_add`):

### Buildings (9)

- [Holy Site](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_2.md) (`building_religious_capital_2`): +400 (planet modifier)
- [Holy Shrine](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_3.md) (`building_religious_capital_3`): +400 (planet modifier)
- [Holy Temple](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_4.md) (`building_religious_capital_4`): +400 (planet modifier)
- [Boreth Monastery](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_klingon_2.md) (`building_religious_capital_klingon_2`): +200 (planet modifier)
- [Boreth Great Monastery](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_klingon_3.md) (`building_religious_capital_klingon_3`): +200 (planet modifier)
- [Boreth Sacred Citadel](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_klingon_4.md) (`building_religious_capital_klingon_4`): +200 (planet modifier)
- [P'Jem Monastery](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_vulcan_2.md) (`building_religious_capital_vulcan_2`): +300 (planet modifier)
- [P'Jem Great Monastery](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_vulcan_3.md) (`building_religious_capital_vulcan_3`): +300 (planet modifier)
- [P'Jem Sacred Sanctuary](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_vulcan_4.md) (`building_religious_capital_vulcan_4`): +300 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
