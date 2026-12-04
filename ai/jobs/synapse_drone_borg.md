# Primary Adjunct

- **Type:** Job
- **ID:** `synapse_drone_borg`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=synapse_drone_borg](https://www.stnewhorizons.org/economy.html?tab=jobs&select=synapse_drone_borg)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_culture_worker`
- **File:** `STH_jobs.txt`

## Description

The firing of certain complex operations requires key units within the Collective, controlled by Primary Adjuncts to ensure the continual operation of drones across the unified consensus.

## Resources

What this job produces and consumes:

- Category: Culture Worker Jobs
- **Upkeep:**
  - +2 Supplies
- **Produces:**
  - +3 Unity
  - +1.5 Society Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +1.5, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +3
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -2
- **Modifies resources (2):**
  - +1% Output of [Influence](https://www.stnewhorizons.org/ai/resources/influence.md) (`influence`) (`country_power_projection_influence_produces_mult`, country modifier)
  - +1% Output of [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) (`country_unity_produces_mult`, country modifier)

## Modifiers

- **Planet Modifier:**
  - +5 Amenities
  - +1% Simple Drone Production
- **Country Modifier:**
  - +1% Influence from Power Projection
  - +1% Unity Production
- **Triggered Country Modifier:**
  - +0.055 Naval Capacity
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
  - Is Assimilator Tech: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10

## Provided by (9)

Buildings, districts and deposits whose modifiers add this job (`job_synapse_drone_borg_add`):

### Buildings (9)

- [Planetary Node Adjutant](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_1.md) (`building_borg_capital_1`): +100 (planet modifier)
- [Local Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_2.md) (`building_borg_capital_2`): +100 (planet modifier)
- [Prime Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_3.md) (`building_borg_capital_3`): +100 (planet modifier)
- [Central Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_4.md) (`building_borg_capital_4`): +100 (planet modifier)
- [Nexus Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_5.md) (`building_borg_capital_5`): +100 (planet modifier)
- [Hive Node](https://www.stnewhorizons.org/ai/buildings/space_building_queen_1.md) (`space_building_queen_1`): +200 (planet modifier)
- [Hive Junction](https://www.stnewhorizons.org/ai/buildings/space_building_queen_2.md) (`space_building_queen_2`): +300 (planet modifier)
- [Hive Conflux](https://www.stnewhorizons.org/ai/buildings/space_building_queen_3.md) (`space_building_queen_3`): +400 (planet modifier)
- [Hive Hub](https://www.stnewhorizons.org/ai/buildings/space_building_queen_4.md) (`space_building_queen_4`): +500 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
