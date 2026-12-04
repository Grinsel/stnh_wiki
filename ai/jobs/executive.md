# Executive

- **Type:** Job
- **ID:** `executive`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=executive](https://www.stnewhorizons.org/economy.html?tab=jobs&select=executive)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_merchant`
- **File:** `STH_ruler_jobs.txt`

## Description

Executives control vast amounts of influence within this organisation.

## Resources

What this job produces and consumes:

- Category: Merchant Jobs
- **Produces:**
  - +6 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +6

## Modifiers

- **Country Modifier:**
  - +0% Empire Size from Districts
  - +0.25 Leader Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +500 Amenities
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

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:

## Provided by (3)

Buildings, districts and deposits whose modifiers add this job (`job_executive_add`):

### Buildings (3)

- [Industrial Complex](https://www.stnewhorizons.org/ai/buildings/building_forge_capital_3.md) (`building_forge_capital_3`): +100 (planet modifier)
- [Industrial Capital](https://www.stnewhorizons.org/ai/buildings/building_forge_capital_4.md) (`building_forge_capital_4`): +200 (planet modifier)
- [The Forge](https://www.stnewhorizons.org/ai/buildings/building_forge_capital_5.md) (`building_forge_capital_5`): +300 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
