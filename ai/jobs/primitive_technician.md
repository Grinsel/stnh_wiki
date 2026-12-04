# Technician

- **Type:** Job
- **ID:** `primitive_technician`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_technician](https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_technician)

## Info

- **Category:** `worker`
- **Capped by Modifier:** Yes
- **Icon:** `job_technician`
- **File:** `05_primitive_jobs.txt`

## Description

These technicians shuffle coal or maintain primitive nuclear generators.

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

- **Any one of:**
  - **The planet:**
    - Is the capital world
  - **The owner:**
    - Is a primitive civilization
    - Country flag *"steam_age"* is set OR Country flag *"machine_age"* is set OR Country flag *"industrial_age"* is set OR Country flag *"atomic_age"* is set OR Country flag *"early_space_age"* is set

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_primitive_technician_add`):

### Buildings (1)

- [Primitive Power Plant](https://www.stnewhorizons.org/ai/buildings/building_primitive_power_plant.md) (`building_primitive_power_plant`): +200 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
