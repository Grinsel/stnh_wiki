# Factory Drone

- **Type:** Job
- **ID:** `primitive_hive_factory_drone`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_hive_factory_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_hive_factory_drone)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** Yes
- **Icon:** `job_primitive_laborer`
- **File:** `05_primitive_jobs.txt`

## Description

Drones that are more or less part of the very factory they work in. These specialized laborers assemble everything from weapons to vehicles at an astounding rate.

## Resources

What this job produces and consumes:

- Category: Artisan Jobs
- **Upkeep:**
  - +2 Minerals
- **Produces:**
  - +2 Alloys

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) +2
- **Upkeep:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) -2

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

- Base priority: 10
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `primitive_hive_factory_drone = true`
- `RESOURCE = true`
- `alloys = true`

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_primitive_hive_factory_drone_add`):

### Buildings (1)

- [Basic Factories](https://www.stnewhorizons.org/ai/buildings/building_hive_primitive_factory.md) (`building_hive_primitive_factory`): +200 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
