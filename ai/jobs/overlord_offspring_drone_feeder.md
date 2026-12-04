# Offspring Drone Feeder

- **Type:** Job
- **ID:** `overlord_offspring_drone_feeder`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_offspring_drone_feeder](https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_offspring_drone_feeder)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** Yes
- **Icon:** `job_spawning_drone`
- **File:** `08_overlord_jobs.txt`

## Description

It is a prestigious responsibility to keep the Offspring safe and comfortable, even if the role often involves merely gathering food for it.

## Resources

What this job produces and consumes:

- Category: Offspring Drone Feeder
- **Upkeep:**
  - **Trigger:**
    - The owner -> The overlord exists
    - **The owner -> The overlord:**
      - Is Lithoid: **yes**
  - +6 Minerals

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) -6

## Modifiers

- **Planet Modifier:**
  - +5% Worker Production

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Complex Specialist Job Check Trigger: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 200

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_overlord_offspring_drone_feeder_add`):

### Buildings (1)

- [Offspring Nest](https://www.stnewhorizons.org/ai/buildings/holding_offspring_nest.md) (`holding_offspring_nest`): +100 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
