# Monk

- **Type:** Job
- **ID:** `preacher`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=preacher](https://www.stnewhorizons.org/economy.html?tab=jobs&select=preacher)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_high_priest`
- **File:** `STH_worker_jobs.txt`

## Description

Monks follow their teachings and often dedicate their lives to the cause.

## Resources

What this job produces and consumes:

- Category: Priest Jobs
- **Produces:**
  - +2 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

- **Planet Modifier:**
  - +150 Amenities
- **Triggered Planet Modifier:**
  - **Potential:**
    - **Any one of:**
      - **None of the following:**
        - Job Is Vulcan: OR Job Is Bajoran: OR Job Is Kinshaya: OR Job Is Klingon:
      - Job Is Klingon: **yes**
  - **Modifier:**
    - +50 Amenities
- **Triggered Country Modifier:**
  - **Potential:**
    - Job Is Kinshaya: **yes**
  - **Modifier:**
    - +0.11 Naval Capacity

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Shackled Holo: **no**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **More likely (x1.25)** if
  - The planet exists
  - **The planet:**
    - Free Amenities: fewer than 0
- **Less likely (x0.75)** if
  - The planet exists
  - **The planet:**
    - Free Amenities: more than 5
- **More likely (x2)** if Is Spiritualist Pop Group:

## Provided by (9)

Buildings, districts and deposits whose modifiers add this job (`job_preacher_add`):

### Buildings (9)

- [Holy Site](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_2.md) (`building_religious_capital_2`): +200 (planet modifier)
- [Holy Shrine](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_3.md) (`building_religious_capital_3`): +200 (planet modifier)
- [Holy Temple](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_4.md) (`building_religious_capital_4`): +200 (planet modifier)
- [Boreth Monastery](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_klingon_2.md) (`building_religious_capital_klingon_2`): +400 (planet modifier)
- [Boreth Great Monastery](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_klingon_3.md) (`building_religious_capital_klingon_3`): +400 (planet modifier)
- [Boreth Sacred Citadel](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_klingon_4.md) (`building_religious_capital_klingon_4`): +400 (planet modifier)
- [P'Jem Monastery](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_vulcan_2.md) (`building_religious_capital_vulcan_2`): +300 (planet modifier)
- [P'Jem Great Monastery](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_vulcan_3.md) (`building_religious_capital_vulcan_3`): +300 (planet modifier)
- [P'Jem Sacred Sanctuary](https://www.stnewhorizons.org/ai/buildings/building_religious_capital_vulcan_4.md) (`building_religious_capital_vulcan_4`): +300 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
