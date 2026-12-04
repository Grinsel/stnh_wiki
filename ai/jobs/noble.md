# Noble

- **Type:** Job
- **ID:** `noble`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=noble](https://www.stnewhorizons.org/economy.html?tab=jobs&select=noble)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_noble`
- **File:** `STH_ruler_jobs.txt`

## Description

Those of the royal bloodlines are often granted privileges but are charged with leading their subjects fairly.

## Resources

What this job produces and consumes:

- Category: Administrator Jobs
- **Produces:**
  - +6 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +6

## Modifiers

- **Planet Modifier:**
  - +5 Stability
- **Country Modifier:**
  - +0% Empire Size from Districts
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

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
