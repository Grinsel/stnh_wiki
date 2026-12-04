# Artisan

- **Type:** Job
- **ID:** `artisan`
- **Listed in:** [Jobs > specialist](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=artisan](https://www.stnewhorizons.org/economy.html?tab=jobs&select=artisan)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_artisan`
- **File:** `STH_specialist_jobs.txt`

## Description

Artisans are skilled workers, capable of producing high-quality goods.

## Resources

What this job produces and consumes:

- Category: Artisan Jobs
- **Upkeep:**
  - **Trigger:**
    - **Any one of:**
      - Job Is Rigellian: **no**
      - Job Is Romulan: **no**
      - Job Is Gorn: **no**
      - Job Is Saurian: **no**
      - Job Is Klingon: **no**
      - Job Is Dominion: **no**
      - Job Is North Star: **no**
  - +1.5 Minerals
- **Produces:**
  - +7 Supplies

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](../resources/consumer_goods.md) (`consumer_goods`) +7
- **Upkeep:** [Minerals](../resources/minerals.md) (`minerals`) -1.5

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Country flag *"sth_job_bonus_holographic_2"* is set
  - **Modifier:**
    - +10% Consumer Goods from Jobs

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `artisan = true`
- `RESOURCE = true`
- `consumer_goods = true`
- **More likely (x2)** if Is enslaved AND Can Take Servant Job:
- **More likely (x1.2)** if
  - The planet exists
  - **The planet:**
    - Has Available Jobs: Artisan
  - The owner exists
  - **The owner:**
    - Is AI-controlled
    - **Has Monthly Income:**
      - Resource: Supplies
      - Value: fewer than 5

## Provided by (21)

Buildings, districts and deposits whose modifiers add this job (`job_artisan_add`):

### Buildings (20)

- [Supply Acquisition Site I](../buildings/building_acquisition_plant_1.md) (`building_acquisition_plant_1`): +50 (planet modifier)
- [Supply Acquisition Site II](../buildings/building_acquisition_plant_2.md) (`building_acquisition_plant_2`): +100 (planet modifier)
- [Supply Acquisition Site III](../buildings/building_acquisition_plant_3.md) (`building_acquisition_plant_3`): +150 (planet modifier)
- [Supply Acquisition Site IV](../buildings/building_acquisition_plant_4.md) (`building_acquisition_plant_4`): +200 (planet modifier)
- [Affluence Center](../buildings/building_affluence_center.md) (`building_affluence_center`): +500 (planet modifier)
- [Civilian Industrial Centre](../buildings/building_factory_1.md) (`building_factory_1`): +100 (triggered planet modifier, only while its condition is met)
- [Civilian Fabricator Complex](../buildings/building_factory_2.md) (`building_factory_2`): +200 (triggered planet modifier, only while its condition is met)
- [Civilian-Grade Nano-Chambers Replicator](../buildings/building_factory_3.md) (`building_factory_3`): +300 (triggered planet modifier, only while its condition is met)
- [Main Civilian-Grade Replicator](../buildings/building_factory_4.md) (`building_factory_4`): +400 (triggered planet modifier, only while its condition is met)
- [Distillery I](../buildings/building_factory_distillery_1.md) (`building_factory_distillery_1`): +100 (triggered planet modifier, only while its condition is met)
- [Distillery II](../buildings/building_factory_distillery_2.md) (`building_factory_distillery_2`): +200 (triggered planet modifier, only while its condition is met)
- [Distillery III](../buildings/building_factory_distillery_3.md) (`building_factory_distillery_3`): +300 (triggered planet modifier, only while its condition is met)
- [Distillery IV](../buildings/building_factory_distillery_4.md) (`building_factory_distillery_4`): +400 (triggered planet modifier, only while its condition is met)
- [Saloon](../buildings/building_north_saloon.md) (`building_north_saloon`): +200 (planet modifier)
- [Rura Penthe Penal Complex](../buildings/building_penal_capital_rure_3.md) (`building_penal_capital_rure_3`): +300 (planet modifier)
- [Rura Penthe Penal Citadel](../buildings/building_penal_capital_rure_4.md) (`building_penal_capital_rure_4`): +800 (planet modifier)
- [Cloning Facility](../buildings/building_spawning_pool_1.md) (`building_spawning_pool_1`): +100 (planet modifier)
- [Cloning Complex](../buildings/building_spawning_pool_2.md) (`building_spawning_pool_2`): +150 (planet modifier)
- [Automated Cloning Centre](../buildings/building_spawning_pool_3.md) (`building_spawning_pool_3`): +200 (planet modifier)
- [Fully Automated Cloning Facility](../buildings/building_spawning_pool_4.md) (`building_spawning_pool_4`): +250 (planet modifier)

### Deposits (1)

- [Industrial Wing](../deposits/d_helix_industry.md) (`d_helix_industry`): +100 (planet modifier)

---

[Jobs index](index.md) | [All areas](../index.md)
