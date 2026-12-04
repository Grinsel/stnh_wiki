# Undine Caretaker

- **Type:** Job
- **ID:** `soldier_UND`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=soldier_UND](https://www.stnewhorizons.org/economy.html?tab=jobs&select=soldier_UND)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_soldier`
- **File:** `STH_soldier_jobs.txt`

## Description

Specially modified agents of the Undine, with the ability to take on the appearance of other species.

## Resources

What this job produces and consumes:

- Category: Soldier Jobs
- **Produces:**
  - +1 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +1

## Modifiers

- **Planet Modifier:**
  - +2 Defense Armies
- **Country Modifier:**
  - +0.55 Naval Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The planet:**
      - Has active modifier **Martial Law**
  - **Modifier:**
    - +5 Stability
- **Triggered Country Modifier:**
  - +0.55 Naval Capacity
  - Mult: Modifier:Pop Job Naval Add

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Shackled Holo: **no**
- The owner exists
- **The owner:**
  - Is Undine Empire: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 100
- **More likely (x2)** if
  - The owner exists
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Trained Officers
      - Value: fewer than 0
- **Less likely (x0.25)** if Can Take Servant Job:

## Provided by (10)

Buildings, districts and deposits whose modifiers add this job (`job_soldier_UND_add`):

### Buildings (9)

- [Undine Invasion Pod](https://www.stnewhorizons.org/ai/buildings/building_naval_HQ_1_undine.md) (`building_naval_HQ_1_undine`): +200 (triggered planet modifier, only while its condition is met)
- [Local Spawn](https://www.stnewhorizons.org/ai/buildings/building_undine_academy_1.md) (`building_undine_academy_1`): +200 (triggered planet modifier, only while its condition is met)
- [Division Holdings](https://www.stnewhorizons.org/ai/buildings/building_undine_academy_2.md) (`building_undine_academy_2`): +300 (triggered planet modifier, only while its condition is met)
- [Bio Stronghold](https://www.stnewhorizons.org/ai/buildings/building_undine_academy_3.md) (`building_undine_academy_3`): +400 (triggered planet modifier, only while its condition is met)
- [Bio Fortress](https://www.stnewhorizons.org/ai/buildings/building_undine_academy_4.md) (`building_undine_academy_4`): +500 (triggered planet modifier, only while its condition is met)
- [Planetary Hive Centre](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_2.md) (`building_undine_capital_2`): +100 (planet modifier)
- [Planetary Hive Complex](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_3.md) (`building_undine_capital_3`): +100 (planet modifier)
- [Planetary Hive Node](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_4.md) (`building_undine_capital_4`): +100 (planet modifier)
- [Planetary Hive Nexus](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_5.md) (`building_undine_capital_5`): +100 (planet modifier)

### Districts (1)

- [Hive Bio Dwelling](https://www.stnewhorizons.org/ai/districts/district_hive_habitat.md) (`district_hive_habitat`): +100 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
