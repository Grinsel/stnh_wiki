# Replicator

- **Type:** Job
- **ID:** `replicator`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=replicator](https://www.stnewhorizons.org/economy.html?tab=jobs&select=replicator)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_roboticist`
- **File:** `STH_jobs.txt`

## Description

Replicators produce new components to install into new Automated Personnel Units.

## Resources

What this job produces and consumes:

- Category: Pop Assemblers
- **Upkeep:**
  - +3 Supplies
- **Produces:**
  - +1 Engineering Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +1
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -3

## Modifiers

- **Planet Modifier:**
  - +2 Amenities
  - +1 Pop Assembly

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

- Base priority: 500
- **Less likely (x0.1)** if
  - **The planet:**
    - Has active modifier **Drone Population Controls**

## Provided by (9)

Buildings, districts and deposits whose modifiers add this job (`job_replicator_add`):

### Buildings (9)

- [Deployment Post](https://www.stnewhorizons.org/ai/buildings/building_deployment_post.md) (`building_deployment_post`): +100 (planet modifier)
- [Administrative Array](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_2.md) (`building_machine_capital_2`): +100 (planet modifier)
- [Regional Node](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_3.md) (`building_machine_capital_3`): +100 (planet modifier)
- [Central Processor](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_4.md) (`building_machine_capital_4`): +100 (planet modifier)
- [Primary Nexus](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_5.md) (`building_machine_capital_5`): +100 (planet modifier)
- [Assembly Yard](https://www.stnewhorizons.org/ai/buildings/building_robot_assembly_plant_1.md) (`building_robot_assembly_plant_1`): +100 (planet modifier)
- [APU Construction Platform](https://www.stnewhorizons.org/ai/buildings/building_robot_assembly_plant_2.md) (`building_robot_assembly_plant_2`): +200 (planet modifier)
- [Robot Assembly Plant](https://www.stnewhorizons.org/ai/buildings/building_robot_assembly_plant_3.md) (`building_robot_assembly_plant_3`): +300 (planet modifier)
- [Main Assembly Complex](https://www.stnewhorizons.org/ai/buildings/building_robot_assembly_plant_4.md) (`building_robot_assembly_plant_4`): +400 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
