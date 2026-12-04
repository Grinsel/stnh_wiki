# Technician Drone

- **Type:** Job
- **ID:** `technician_drone`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=technician_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=technician_drone)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_technician`
- **File:** `STH_gestalt_jobs.txt`

## Description

Energy monitoring and flow processing sensors are part of the Technician Drones specialised equipment.

## Resources

What this job produces and consumes:

- Category: Technician Jobs
- **Produces:**
  - +10 Energy Credits

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +10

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
- `technician_drone = true`
- `RESOURCE = true`
- `energy = true`
- **Less likely (x0.9)** if
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Energy Credits
      - Value: more than 50
- **More likely (x1.1)** if
  - The owner exists
  - Years passed: fewer than 1
  - **The owner:**
    - Has valid civic: **Assimilators**
  - Has trait **Assimilated**

## Provided by (18)

Buildings, districts and deposits whose modifiers add this job (`job_technician_drone_add`):

### Buildings (15)

- [Local Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_2.md) (`building_borg_capital_2`): +100 (planet modifier)
- [Prime Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_3.md) (`building_borg_capital_3`): +100 (planet modifier)
- [Central Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_4.md) (`building_borg_capital_4`): +100 (planet modifier)
- [Nexus Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_5.md) (`building_borg_capital_5`): +100 (planet modifier)
- [Fighter Hangar](https://www.stnewhorizons.org/ai/buildings/building_fighter_hangar_1.md) (`building_fighter_hangar_1`): +100 (triggered planet modifier, only while its condition is met)
- [Geothermal Power Station](https://www.stnewhorizons.org/ai/buildings/building_geothermal_power_plant_1.md) (`building_geothermal_power_plant_1`): +100 (triggered planet modifier, only while its condition is met)
- [Omega Facility](https://www.stnewhorizons.org/ai/buildings/building_omega_facility_2.md) (`building_omega_facility_2`): +100 (triggered planet modifier, only while its condition is met)
- [Pergium Power Station](https://www.stnewhorizons.org/ai/buildings/building_pergium_power_plant_1.md) (`building_pergium_power_plant_1`): +100 (triggered planet modifier, only while its condition is met)
- [Planetary Warp Field Nullifier](https://www.stnewhorizons.org/ai/buildings/building_planetary_inhibitor_1.md) (`building_planetary_inhibitor_1`): +100 (triggered planet modifier, only while its condition is met)
- [Planetary Warp Inhibitor](https://www.stnewhorizons.org/ai/buildings/building_planetary_inhibitor_1_tholian.md) (`building_planetary_inhibitor_1_tholian`): +100 (triggered planet modifier, only while its condition is met)
- [Active Planetary Defense System](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_2.md) (`building_planetary_shield_2`): +100 (triggered planet modifier, only while its condition is met)
- [Planetary Shield Generator](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_3.md) (`building_planetary_shield_3`): +100 (triggered planet modifier, only while its condition is met)
- [Aldea Planetary Cloak](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_4.md) (`building_planetary_shield_4`): +100 (triggered planet modifier, only while its condition is met)
- [Polaric Ion Power Station](https://www.stnewhorizons.org/ai/buildings/building_polaric_ion_1.md) (`building_polaric_ion_1`): +100 (triggered planet modifier, only while its condition is met)
- [Temporal Communication Centre](https://www.stnewhorizons.org/ai/buildings/space_building_temporal_1.md) (`space_building_temporal_1`): +100 (triggered planet modifier, only while its condition is met)

### Districts (3)

- [Energy Node](https://www.stnewhorizons.org/ai/districts/district_energy_node.md) (`district_energy_node`): +200 (triggered planet modifier, only while its condition is met)
- [Commercial District](https://www.stnewhorizons.org/ai/districts/district_generator.md) (`district_generator`): +200 (triggered planet modifier, only while its condition is met)
- [Underground Reactor](https://www.stnewhorizons.org/ai/districts/district_generator_underground.md) (`district_generator_underground`): +200 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
