# Undine Gatherer

- **Type:** Job
- **ID:** `undine_toiler`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=undine_toiler](https://www.stnewhorizons.org/economy.html?tab=jobs&select=undine_toiler)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_primitive_laborer`
- **File:** `STH_jobs.txt`

## Description

Undine Gatherers scour Fluidic space for resources for the whole.

## Resources

What this job produces and consumes:

- Category: Jobs
- **Produces:**
  - +1 Minerals
  - +1 Food
  - +1 Energy Credits
  - +1 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +1, [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +1, [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) +1, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +1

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
- **Any one of:**
  - **The owner:**
    - Is Undine Empire: **yes**
  - **The owner:**
    - Country flag *"sth_job_bonus_adaptability_undine_5"* is set

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 0.5
- **Blocked** if
  - **Not:** Species class is **Non-humanoid**

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_undine_toiler_add`):

### Buildings (1)

- [Undine Toiler Outpost](https://www.stnewhorizons.org/ai/buildings/building_undine_toiler_outpost.md) (`building_undine_toiler_outpost`): +1200 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
