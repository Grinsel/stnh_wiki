# Councilor

- **Type:** Job
- **ID:** `noble_klingon`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=noble_klingon](https://www.stnewhorizons.org/economy.html?tab=jobs&select=noble_klingon)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_noble`
- **File:** `STH_jobs.txt`

## Description

Those who sit on the High Council are known as Councilors, and are usually the respected heads of major houses.

## Resources

What this job produces and consumes:

- Category: Noble Jobs
- **Produces:**
  - +1 Supplies
  - +2.5 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +1, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2.5

## Modifiers

- **Planet Modifier:**
  - +4 Stability
  - +400 Amenities
- **Triggered Country Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Country flag *"sth_job_bonus_honour_5"* is set
  - **Modifier:**
    - +0% Empire Size from Districts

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

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:

## Provided by (2)

Buildings, districts and deposits whose modifiers add this job (`job_noble_klingon_add`):

### Buildings (2)

- [High Council Chambers](https://www.stnewhorizons.org/ai/buildings/building_government_1_klingon.md) (`building_government_1_klingon`): +100 (planet modifier)
- [High Council Chambers](https://www.stnewhorizons.org/ai/buildings/building_government_1_klingon.md) (`building_government_1_klingon`): +100 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
