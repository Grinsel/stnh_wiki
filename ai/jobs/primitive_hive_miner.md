# Mining Drone

- **Type:** Job
- **ID:** `primitive_hive_miner`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_hive_miner](https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_hive_miner)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** Yes
- **Icon:** `job_miner`
- **File:** `05_primitive_jobs.txt`

## Description

Sacrificing safety for success, these drones delve deep beneath the earth to feed the ever-hungry engine that is society.

## Resources

What this job produces and consumes:

- Category: Mining Jobs
- **Produces:**
  - +3 Minerals

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) +3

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
  - Country flag *"steam_age"* is set OR Country flag *"machine_age"* is set OR Country flag *"industrial_age"* is set OR Country flag *"atomic_age"* is set OR Country flag *"early_space_age"* is set

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 5
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `primitive_hive_miner = true`
- `RESOURCE = true`
- `minerals = true`

## Provided by (2)

Buildings, districts and deposits whose modifiers add this job (`job_primitive_hive_miner_add`):

### Buildings (2)

- [Primitive Mine](https://www.stnewhorizons.org/ai/buildings/building_hive_primitive_mine.md) (`building_hive_primitive_mine`): +200 (planet modifier)
- [Primitive Mine](https://www.stnewhorizons.org/ai/buildings/building_hive_primitive_mine.md) (`building_hive_primitive_mine`): +800 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
