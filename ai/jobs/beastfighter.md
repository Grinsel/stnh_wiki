# Beastfighter

- **Type:** Job
- **ID:** `beastfighter`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=beastfighter](https://www.stnewhorizons.org/economy.html?tab=jobs&select=beastfighter)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_beastfighter`
- **File:** `14_grand_archive_jobs.txt`

## Description

The greatest of the beastfighters attract hundreds of thousands in attendance. There is no greater source of entertainment for the masses.

## Resources

What this job produces and consumes:

- Category: Primal Jobs
- **Upkeep:**
  - +1 Alloys
  - -1 Supplies
- **Produces:**
  - +2 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2
- **Upkeep:** [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) -1, [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) --1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +200 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Battle Thrall Job Check Trigger: **yes**
- **The owner:**
  - Has Beastfighter Job: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `beastfighter = true`
- `RESOURCE = true`
- `unity = true`
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- **Less likely (x0.2)** if
  - Has Citizenship Rights: **no**
  - **Not:** Has trait **Mechanical**
- **More likely (x10)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Battle Thralls

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
