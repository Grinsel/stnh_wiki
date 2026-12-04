# Spawner

- **Type:** Job
- **ID:** `bio_assembler_undine`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=bio_assembler_undine](https://www.stnewhorizons.org/economy.html?tab=jobs&select=bio_assembler_undine)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_roboticist`
- **File:** `STH_jobs.txt`

## Description

Spawners manage and coordinate new Undine into the Vanguard.

## Resources

What this job produces and consumes:

- Category: Pop Assemblers
- **Upkeep:**
  - +3 Food
- **Produces:**
  - +1 Engineering Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +1
- **Upkeep:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) -3

## Modifiers

- **Planet Modifier:**
  - +20 Amenities
- **Triggered Planet Modifier:**
  - **Potential:**
  - +1 Fake Pop Growth Mod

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

- Base priority: 30
- **Less likely (x0.1)** if
  - **The planet:**
    - Has active modifier **Drone Population Controls**

## Provided by (8)

Buildings, districts and deposits whose modifiers add this job (`job_bio_assembler_undine_add`):

### Buildings (8)

- [Local Planetary Hive](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_1.md) (`building_undine_capital_1`): +100 (planet modifier)
- [Planetary Hive Centre](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_2.md) (`building_undine_capital_2`): +100 (planet modifier)
- [Planetary Hive Complex](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_3.md) (`building_undine_capital_3`): +100 (planet modifier)
- [Planetary Hive Node](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_4.md) (`building_undine_capital_4`): +100 (planet modifier)
- [Planetary Hive Nexus](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_5.md) (`building_undine_capital_5`): +100 (planet modifier)
- [Undine Hatchery](https://www.stnewhorizons.org/ai/buildings/undine_building_nursery_1.md) (`undine_building_nursery_1`): +100 (planet modifier)
- [Improved Undine Hatchery](https://www.stnewhorizons.org/ai/buildings/undine_building_nursery_2.md) (`undine_building_nursery_2`): +300 (planet modifier)
- [Advanced Undine Hatchery](https://www.stnewhorizons.org/ai/buildings/undine_building_nursery_3.md) (`undine_building_nursery_3`): +400 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
