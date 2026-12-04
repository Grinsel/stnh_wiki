# Sustenance Drone

- **Type:** Job
- **ID:** `hive_sustenance_drone`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=hive_sustenance_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=hive_sustenance_drone)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_hunter_gatherer`
- **File:** `05_primitive_jobs.txt`

## Description

The difference between a successful hivemind and a starved one comes down to how successful their resource procurement is.

## Resources

What this job produces and consumes:

- Category: Farming Jobs
- **Produces:**
  - +1 Food

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +1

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
  - Is a Hive Mind
  - Country flag *"stone_age"* is set
- Is Lithoid: **no**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 5
- Factor value:job_weights_modifier if JOB = true AND Hive Sustenance Drone = true AND $RESOURCE$ $VALUE|0$ = true AND Minerals = true AND Is Lithoid:
- Factor value:job_weights_modifier if JOB = true AND Hive Sustenance Drone = true AND $RESOURCE$ $VALUE|0$ = true AND Food = true AND Is Lithoid:

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
