# Crime Boss

- **Type:** Job
- **ID:** `crime_boss`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=crime_boss](https://www.stnewhorizons.org/economy.html?tab=jobs&select=crime_boss)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_criminal`
- **File:** `STH_ruler_jobs.txt`

## Description

Master of the underground criminal empire.

## Resources

What this job produces and consumes:

- Category: Administrator Jobs
- **Produces:**
  - **Trigger:**
    - Job Is Yridian: **yes**
  - +4 Physics Research
  - +4 Society Research
  - +4 Engineering Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +4, [Physics Research](https://www.stnewhorizons.org/ai/resources/physics_research.md) (`physics_research`) +4, [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +4

## Modifiers

- **Planet Modifier:**
  - +25 Crime
- **Triggered Country Modifier:**
  - **Potential:**
    - Job Is Ferengi: **yes**
  - +0.11 Naval Capacity
  - Mult: Modifier:Pop Job Naval Add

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

- Base priority: 100
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_crime_boss_add`):

### Buildings (1)

- [Main Tsunkatse Stadium](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_norcadian.md) (`building_naval_HQ_1_norcadian`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
