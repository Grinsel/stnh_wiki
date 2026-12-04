# Symbiosis Integrator

- **Type:** Job
- **ID:** `symbiosis_integrator`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=symbiosis_integrator](https://www.stnewhorizons.org/economy.html?tab=jobs&select=symbiosis_integrator)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_animal_handler`
- **File:** `14_grand_archive_jobs.txt`

## Description

The best ecosystems are managed with minimal direct intervention for the benefit of all species.

## Resources

What this job produces and consumes:

- Category: Primal Jobs
- **Produces:**
  - +1 Society Research
  - +2 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +1, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - -400 Amenities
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

- **The owner:**
  - Can Think: **yes**
  - Has Symbiosis Integrator Job: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
