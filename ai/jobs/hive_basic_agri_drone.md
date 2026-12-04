# Basic Agricultural Drone

- **Type:** Job
- **ID:** `hive_basic_agri_drone`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=hive_basic_agri_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=hive_basic_agri_drone)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_peasant`
- **File:** `05_primitive_jobs.txt`

## Description

Simple and unspecialized drones work the fields, their consciousness aware that food can be grown, but the task has yet to be optimized.

## Resources

What this job produces and consumes:

- Category: Farming Jobs
- **Produces:**
  - +2 Food

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +2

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
  - Country flag *"bronze_age"* is set OR Country flag *"iron_age"* is set OR Country flag *"late_medieval_age"* is set OR Country flag *"renaissance_age"* is set OR Country flag *"steam_age"* is set
- Is Lithoid: **no**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 5
- Factor value:job_weights_modifier if JOB = true AND Hive Basic Agri Drone = true AND $RESOURCE$ $VALUE|0$ = true AND Minerals = true AND Is Lithoid:
- Factor value:job_weights_modifier if JOB = true AND Hive Basic Agri Drone = true AND $RESOURCE$ $VALUE|0$ = true AND Food = true AND Is Lithoid:

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
