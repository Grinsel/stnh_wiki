# Manufacturers

- **Type:** Job
- **ID:** `primitive_laborer`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_laborer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_laborer)

## Info

- **Category:** `worker`
- **Capped by Modifier:** Yes
- **Icon:** `job_primitive_laborer`
- **File:** `05_primitive_jobs.txt`

## Description

These early industrial manufacturers toil away in factories, which can now be operated day and night thanks to recent advances in electricity.

## Resources

What this job produces and consumes:

- Category: Artisan Jobs
- **Upkeep:**
  - +2 Minerals
- **Produces:**
  - +2 Supplies

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +2
- **Upkeep:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) -2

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

Buildings, districts and deposits whose modifiers add this job (`job_primitive_laborer_add`):

### Buildings (1)

- [Basic Factories](https://www.stnewhorizons.org/ai/buildings/building_primitive_factory.md) (`building_primitive_factory`): +200 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
