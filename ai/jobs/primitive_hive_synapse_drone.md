# Nascent Synapse Drone

- **Type:** Job
- **ID:** `primitive_hive_synapse_drone`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_hive_synapse_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_hive_synapse_drone)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** Yes
- **Icon:** `job_synapse_drone`
- **File:** `05_primitive_jobs.txt`

## Description

The budding Overmind formed between the local drones has found a need to extend their consciousness further. These more cerebral Synapse Drones mainly facilitate this.

## Resources

What this job produces and consumes:

- Category: Administrator Jobs
- **Produces:**
  - +1 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +300 Amenities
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
  - Is a primitive civilization

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `primitive_hive_synapse_drone = true`
- `RESOURCE = true`
- `unity = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
