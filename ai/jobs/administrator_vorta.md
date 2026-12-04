# Vorta Administrator

- **Type:** Job
- **ID:** `administrator_vorta`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=administrator_vorta](https://www.stnewhorizons.org/economy.html?tab=jobs&select=administrator_vorta)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_administrator`
- **File:** `STH_jobs.txt`

## Description

Tasked by the Founders to administer the population, Administrators are meticulous and vain.

## Resources

What this job produces and consumes:

- Category: Administrator Jobs
- **Produces:**
  - +4 Unity
  - +1.5 Physics Research
  - +3 Society Research
  - +1.5 Engineering Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +1.5, [Physics Research](https://www.stnewhorizons.org/ai/resources/physics_research.md) (`physics_research`) +1.5, [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +3, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +4

## Modifiers

- **Planet Modifier:**
  - -10 Crime
- **Country Modifier:**
  - -1% Empire Size from Pops
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +800 Amenities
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

- Species class is **Gene-Engineered**
- The owner exists
- **The owner:**
  - Is Dominion Job Empire: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 100

## Provided by (5)

Buildings, districts and deposits whose modifiers add this job (`job_administrator_vorta_add`):

### Buildings (5)

- [Cloning Centre](https://www.stnewhorizons.org/ai/buildings/building_cloning_capital_2.md) (`building_cloning_capital_2`): +100 (planet modifier)
- [Cloning Complex](https://www.stnewhorizons.org/ai/buildings/building_cloning_capital_3.md) (`building_cloning_capital_3`): +100 (planet modifier)
- [Cloning Capital](https://www.stnewhorizons.org/ai/buildings/building_cloning_capital_4.md) (`building_cloning_capital_4`): +100 (planet modifier)
- [Main Cloning Capital](https://www.stnewhorizons.org/ai/buildings/building_cloning_capital_5.md) (`building_cloning_capital_5`): +100 (planet modifier)
- [The Great Link](https://www.stnewhorizons.org/ai/buildings/building_link_capital_2.md) (`building_link_capital_2`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
