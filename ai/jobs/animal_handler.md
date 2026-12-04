# Animal Handler

- **Type:** Job
- **ID:** `animal_handler`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=animal_handler](https://www.stnewhorizons.org/economy.html?tab=jobs&select=animal_handler)

## Info

- **Category:** `specialist`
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
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **The owner:**
  - Has Animal Handler Job: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 15
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `animal_handler = true`
- `RESOURCE = true`
- `unity = true`
- `FACTOR = true`
- `0.25 = true`
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- **Less likely (x0.2)** if
  - Has Citizenship Rights: **no**
  - **Not:** Has trait **Mechanical**
- **More likely (x3)** if
  - Has trait **Domestic Protocols**
  - Is Non Sapient Robot: OR Sth Is Shackled Synthetic:
- **Less likely (x0.1)** if Is Domestic Servant:

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
