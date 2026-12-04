# Wonder Curator Drone

- **Type:** Job
- **ID:** `drone_wonder_curator`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=drone_wonder_curator](https://www.stnewhorizons.org/economy.html?tab=jobs&select=drone_wonder_curator)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_wonder_curator`
- **File:** `14_grand_archive_jobs.txt`

## Description

Selects pieces for display based on an objective set of artistic parameters.

## Resources

What this job produces and consumes:

- Category: Evaluator Jobs
- **Produces:**
  - +5 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +5

## Modifiers

- **Country Modifier:**
  - +10 Edict Fund
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - -1000 Amenities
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

- Can Think: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `drone_wonder_curator = true`
- `RESOURCE = true`
- `unity = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
