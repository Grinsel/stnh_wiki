# Mining Drone

- **Type:** Job
- **ID:** `mining_drone`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=mining_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=mining_drone)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_miner`
- **File:** `STH_gestalt_jobs.txt`

## Description

Drill enhancements and improved limb tensile strength allow mining drones to efficiently move large amounts of raw material.

## Resources

What this job produces and consumes:

- Category: Mining Jobs
- **Produces:**
  - +4.5 Minerals

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) +4.5

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 5
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `mining_drone = true`
- `RESOURCE = true`
- `minerals = true`
- **More likely (x1.1)** if
  - The owner exists
  - Years passed: fewer than 1
  - **The owner:**
    - Has valid civic: **Assimilators**
- **Less likely (x0.9)** if
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Minerals
      - Value: more than 85

## Provided by (10)

Buildings, districts and deposits whose modifiers add this job (`job_mining_drone_add`):

### Buildings (5)

- [Altamid Mine](https://www.stnewhorizons.org/ai/buildings/building_altamid_mine.md) (`building_altamid_mine`): +600 (triggered planet modifier, only while its condition is met)
- [Kemocite Mine](https://www.stnewhorizons.org/ai/buildings/building_kemocite_mine_1.md) (`building_kemocite_mine_1`): +100 (triggered planet modifier, only while its condition is met)
- [Pergium Mine](https://www.stnewhorizons.org/ai/buildings/building_pergium_mine_1.md) (`building_pergium_mine_1`): +100 (triggered planet modifier, only while its condition is met)
- [Crystal Mine](https://www.stnewhorizons.org/ai/buildings/building_time_crystal_mine_1.md) (`building_time_crystal_mine_1`): +100 (triggered planet modifier, only while its condition is met)
- [Trellium Mine](https://www.stnewhorizons.org/ai/buildings/building_trellium_mine_1.md) (`building_trellium_mine_1`): +100 (triggered planet modifier, only while its condition is met)

### Districts (5)

- [Industrial District](https://www.stnewhorizons.org/ai/districts/district_mining.md) (`district_mining`): +200 (triggered planet modifier, only while its condition is met)
- [Heavy Industrial District](https://www.stnewhorizons.org/ai/districts/district_mining_cardassian.md) (`district_mining_cardassian`): +200 (triggered planet modifier, only while its condition is met)
- [Crystal Processing District](https://www.stnewhorizons.org/ai/districts/district_mining_lava.md) (`district_mining_lava`): +200 (triggered planet modifier, only while its condition is met)
- [Production Node](https://www.stnewhorizons.org/ai/districts/district_mining_uncapped.md) (`district_mining_uncapped`): +200 (triggered planet modifier, only while its condition is met)
- [Underground Cavern](https://www.stnewhorizons.org/ai/districts/district_mining_underground.md) (`district_mining_underground`): +200 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
