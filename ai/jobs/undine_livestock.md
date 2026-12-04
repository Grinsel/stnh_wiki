# The Infested

- **Type:** Job
- **ID:** `undine_livestock`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=undine_livestock](https://www.stnewhorizons.org/economy.html?tab=jobs&select=undine_livestock)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_undine_livestock`
- **File:** `STH_jobs.txt`

## Description

The inferior organic have no place in Undine society, they are rounded up ready to be infested and broken down to resupply the biomass reserves.

## Resources

What this job produces and consumes:

- Category: Livestock
- **Produces:**
  - +3 Unity
  - +4 Food
  - +4 Minerals

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +4, [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) +4, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +3

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has adopted tradition **Dominance Traditions Finished**
  - **Modifier:**
    - +0.01 Bonus Pop Growth

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Is enslaved

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Shackled Holo: **no**
- The owner exists
- **The owner:**
  - Is Undine Empire: **yes**
- **Any one of:**
  - **Has Citizenship Type:**
    - Type: Slaves
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **Blocked** if Is Robotic Species:

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_undine_livestock_add`):

### Buildings (1)

- [Biomatter Harvesting Centre](https://www.stnewhorizons.org/ai/buildings/building_harvesting_undine_1.md) (`building_harvesting_undine_1`): +5 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
