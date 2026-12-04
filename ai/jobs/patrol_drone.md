# Patrol Drone

- **Type:** Job
- **ID:** `patrol_drone`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=patrol_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=patrol_drone)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_enforcer`
- **File:** `STH_jobs.txt`

## Description

Designed for security and cohesion, patrols drones ensure errant behaviour is quickly corrected.

## Resources

What this job produces and consumes:

- Category: Enforcer Jobs
- **Produces:**
  - +2 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

- **Planet Modifier:**
  - -20 Crime
  - +5 Stability
  - +2 Defense Armies
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The planet:**
      - Has active modifier **Compliance Protocols**
  - **Modifier:**
    - -10 Crime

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

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10

## Provided by (7)

Buildings, districts and deposits whose modifiers add this job (`job_patrol_drone_add`):

### Buildings (7)

- [Regional Node](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_3.md) (`building_machine_capital_3`): +100 (planet modifier)
- [Central Processor](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_4.md) (`building_machine_capital_4`): +100 (planet modifier)
- [Primary Nexus](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_5.md) (`building_machine_capital_5`): +100 (planet modifier)
- [Hive Equilibrium Depot](https://www.stnewhorizons.org/ai/buildings/building_police_hive_1.md) (`building_police_hive_1`): +200 (triggered planet modifier, only while its condition is met)
- [Hive Equilibrium Node](https://www.stnewhorizons.org/ai/buildings/building_police_hive_2.md) (`building_police_hive_2`): +300 (triggered planet modifier, only while its condition is met)
- [Hive Equilibrium Segment](https://www.stnewhorizons.org/ai/buildings/building_police_hive_3.md) (`building_police_hive_3`): +400 (triggered planet modifier, only while its condition is met)
- [Hive Equilibrium Complex](https://www.stnewhorizons.org/ai/buildings/building_police_hive_4.md) (`building_police_hive_4`): +500 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
