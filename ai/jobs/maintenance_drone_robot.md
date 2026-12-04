# Custodian Drone

- **Type:** Job
- **ID:** `maintenance_drone_robot`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=maintenance_drone_robot](https://www.stnewhorizons.org/economy.html?tab=jobs&select=maintenance_drone_robot)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_manager`
- **File:** `STH_gestalt_jobs.txt`

## Description

Universal adapters, repair nanites and power supplies allow custodian drones to undertake a variety of technical jobs efficiently.

## Resources

What this job produces and consumes:

- Category: Jobs
- **Produces:**
  - +1 Energy Credits
  - +1 Trade

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +1, [Trade](https://www.stnewhorizons.org/ai/resources/trade.md) (`trade`) +1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +400 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- The owner exists
- **The owner:**
  - Is Assimilator Tech: **no**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 3
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`

## Provided by (23)

Buildings, districts and deposits whose modifiers add this job (`job_maintenance_drone_robot_add`):

### Buildings (23)

- [Deuterium Collector](https://www.stnewhorizons.org/ai/buildings/building_collector_heavy_water_1.md) (`building_collector_heavy_water_1`): +100 (triggered planet modifier, only while its condition is met)
- [Water-Ice Collector](https://www.stnewhorizons.org/ai/buildings/building_collector_water_1.md) (`building_collector_water_1`): +100 (triggered planet modifier, only while its condition is met)
- [Primitive Synthetic Dilithium Manufactury](https://www.stnewhorizons.org/ai/buildings/building_crystal_plant_1.md) (`building_crystal_plant_1`): +100 (triggered planet modifier, only while its condition is met)
- [Gamma-Radiation Synthetic Dilithium Manufactury](https://www.stnewhorizons.org/ai/buildings/building_crystal_plant_2.md) (`building_crystal_plant_2`): +100 (triggered planet modifier, only while its condition is met)
- [Piezoelectric Synthetic Dilithium Manufactury](https://www.stnewhorizons.org/ai/buildings/building_crystal_plant_3.md) (`building_crystal_plant_3`): +100 (triggered planet modifier, only while its condition is met)
- [Duranium Forge](https://www.stnewhorizons.org/ai/buildings/building_duranium_forge.md) (`building_duranium_forge`): +100 (triggered planet modifier, only while its condition is met)
- [Neutron Enricher](https://www.stnewhorizons.org/ai/buildings/building_enricher_1.md) (`building_enricher_1`): +100 (triggered planet modifier, only while its condition is met)
- [Matter Fabricator](https://www.stnewhorizons.org/ai/buildings/building_fabricator_1.md) (`building_fabricator_1`): +100 (triggered planet modifier, only while its condition is met)
- [Matter Synthesiser](https://www.stnewhorizons.org/ai/buildings/building_fabricator_2.md) (`building_fabricator_2`): +100 (triggered planet modifier, only while its condition is met)
- [Protein Fabricator](https://www.stnewhorizons.org/ai/buildings/building_food_fabricator_1.md) (`building_food_fabricator_1`): +100 (triggered planet modifier, only while its condition is met)
- [Food Replicator](https://www.stnewhorizons.org/ai/buildings/building_food_fabricator_2.md) (`building_food_fabricator_2`): +100 (triggered planet modifier, only while its condition is met)
- [Advanced Water Purifier](https://www.stnewhorizons.org/ai/buildings/building_generator_water_1.md) (`building_generator_water_1`): +100 (triggered planet modifier, only while its condition is met)
- [Industrial Replicator](https://www.stnewhorizons.org/ai/buildings/building_industrial_replicator.md) (`building_industrial_replicator`): +100 (triggered planet modifier, only while its condition is met)
- [Fabrication Complex I](https://www.stnewhorizons.org/ai/buildings/building_machine_fabrication_1.md) (`building_machine_fabrication_1`): +100 (triggered planet modifier, only while its condition is met)
- [Fabrication Complex II](https://www.stnewhorizons.org/ai/buildings/building_machine_fabrication_2.md) (`building_machine_fabrication_2`): +100 (triggered planet modifier, only while its condition is met)
- [Fabrication Complex III](https://www.stnewhorizons.org/ai/buildings/building_machine_fabrication_3.md) (`building_machine_fabrication_3`): +100 (triggered planet modifier, only while its condition is met)
- [Maintenance Depot](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_1.md) (`building_maintenance_depot_1`): +200 (triggered planet modifier, only while its condition is met)
- [Maintenance Station](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_2.md) (`building_maintenance_depot_2`): +400 (triggered planet modifier, only while its condition is met)
- [Maintenance Complex](https://www.stnewhorizons.org/ai/buildings/building_maintenance_depot_3.md) (`building_maintenance_depot_3`): +600 (triggered planet modifier, only while its condition is met)
- [Metaphasic Collector](https://www.stnewhorizons.org/ai/buildings/building_metaphstic_collector.md) (`building_metaphstic_collector`): +100 (triggered planet modifier, only while its condition is met)
- [Omega Reactor](https://www.stnewhorizons.org/ai/buildings/building_omega_reactor.md) (`building_omega_reactor`): +100 (triggered planet modifier, only while its condition is met)
- [Storage Silo](https://www.stnewhorizons.org/ai/buildings/building_resource_silo_1.md) (`building_resource_silo_1`): +100 (triggered planet modifier, only while its condition is met)
- [Industrial Water Extractor](https://www.stnewhorizons.org/ai/buildings/space_building_generator_water_1.md) (`space_building_generator_water_1`): +100 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
