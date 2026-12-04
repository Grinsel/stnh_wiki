# Psi Master

- **Type:** Job
- **ID:** `administrator_UND`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=administrator_UND](https://www.stnewhorizons.org/economy.html?tab=jobs&select=administrator_UND)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_administrator`
- **File:** `STH_ruler_jobs.txt`

## Description

The Undine Psi Masters have uniquely strong psychic powers used to coordinate the Undine hordes.

## Resources

What this job produces and consumes:

- Category: Administrator Jobs
- **Produces:**
  - +4 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +4
- **Modifies resources (1):**
  - +1% Output of [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) (`country_unity_produces_mult`, country modifier)

## Modifiers

- **Country Modifier:**
  - +0% Empire Size from Districts
  - +1% Unity Production
  - +5.5 Naval Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +500 Amenities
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

- Is Shackled Holo: **no**
- The owner exists
- **The owner:**
  - Is Undine Empire: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:

## Provided by (14)

Buildings, districts and deposits whose modifiers add this job (`job_administrator_UND_add`):

### Buildings (14)

- [Communal Merging Centre](https://www.stnewhorizons.org/ai/buildings/building_holodeck_undine_1.md) (`building_holodeck_undine_1`): +200 (planet modifier)
- [Psi-Theatre](https://www.stnewhorizons.org/ai/buildings/building_holodeck_undine_2.md) (`building_holodeck_undine_2`): +400 (planet modifier)
- [Mind Merge Centre](https://www.stnewhorizons.org/ai/buildings/building_holodeck_undine_3.md) (`building_holodeck_undine_3`): +600 (planet modifier)
- [Omicron Psi Field Projector](https://www.stnewhorizons.org/ai/buildings/building_holodeck_undine_4.md) (`building_holodeck_undine_4`): +800 (planet modifier)
- [Local Planetary Hive](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_1.md) (`building_undine_capital_1`): +100 (planet modifier)
- [Planetary Hive Centre](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_2.md) (`building_undine_capital_2`): +100 (planet modifier)
- [Planetary Hive Complex](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_3.md) (`building_undine_capital_3`): +100 (planet modifier)
- [Planetary Hive Node](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_4.md) (`building_undine_capital_4`): +100 (planet modifier)
- [Planetary Hive Nexus](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_5.md) (`building_undine_capital_5`): +100 (planet modifier)
- [Ancient Undine Temple](https://www.stnewhorizons.org/ai/buildings/building_undine_temple.md) (`building_undine_temple`): +100 (planet modifier)
- [Undine Hive Node](https://www.stnewhorizons.org/ai/buildings/space_building_undine_1.md) (`space_building_undine_1`): +200 (planet modifier)
- [Undine Hive Junction](https://www.stnewhorizons.org/ai/buildings/space_building_undine_2.md) (`space_building_undine_2`): +300 (planet modifier)
- [Undine Hive Conflux](https://www.stnewhorizons.org/ai/buildings/space_building_undine_3.md) (`space_building_undine_3`): +400 (planet modifier)
- [Undine Hive Hub](https://www.stnewhorizons.org/ai/buildings/space_building_undine_4.md) (`space_building_undine_4`): +500 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
