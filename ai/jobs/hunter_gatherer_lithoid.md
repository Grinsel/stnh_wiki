# Hunter-Gatherer

- **Type:** Job
- **ID:** `hunter_gatherer_lithoid`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=hunter_gatherer_lithoid](https://www.stnewhorizons.org/economy.html?tab=jobs&select=hunter_gatherer_lithoid)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_hunter_gatherer_lithoid`
- **File:** `05_primitive_jobs.txt`

## Description

These semi-nomadic explorers survive by foraging and hunting. There is evidence of early tool use.

## Resources

What this job produces and consumes:

- Category: Farming Jobs
- **Produces:**
  - +1 Minerals

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) +1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +100 Amenities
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
  - Is a primitive civilization
  - Is not a Hive Mind
  - Country flag *"stone_age"* is set
- Is Lithoid: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
