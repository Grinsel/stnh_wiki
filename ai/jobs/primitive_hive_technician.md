# Technician Drone

- **Type:** Job
- **ID:** `primitive_hive_technician`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_hive_technician](https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_hive_technician)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** Yes
- **Icon:** `job_technician`
- **File:** `05_primitive_jobs.txt`

## Description

Operating dirty energy generators is not a job any living being can do forever. Still, these drones are enhanced with superior lungs as well as inherent radioactive resistance, so they last longer than most.

## Resources

What this job produces and consumes:

- Category: Technician Jobs
- **Produces:**
  - +1 Energy Credits

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +1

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
- `primitive_hive_technician = true`
- `RESOURCE = true`
- `energy = true`

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_primitive_hive_technician_add`):

### Buildings (1)

- [Primitive Power Plant](https://www.stnewhorizons.org/ai/buildings/building_hive_primitive_power_plant.md) (`building_hive_primitive_power_plant`): +200 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
