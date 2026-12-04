# Wonder Curator

- **Type:** Job
- **ID:** `wonder_curator`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=wonder_curator](https://www.stnewhorizons.org/economy.html?tab=jobs&select=wonder_curator)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_wonder_curator`
- **File:** `14_grand_archive_jobs.txt`

## Description

A sense of style and artistry is required when displaying the visual wonders of the galaxy.

## Resources

What this job produces and consumes:

- Category: Culture Worker Jobs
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
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Complex Specialist Job Check Trigger: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `wonder_curator = true`
- `RESOURCE = true`
- `unity = true`
- **Less likely (x0.2)** if
  - Has Citizenship Rights: **no**
  - **Not:** Has trait **Mechanical**
- **More likely (x2)** if
  - **Has Living Standard:**
    - Type: Academic Privilege
- **Less likely (x0.1)** if Can Take Servant Job:
- **Less likely (x0.8)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
