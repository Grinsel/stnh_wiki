# Nursery Drone

- **Type:** Job
- **ID:** `spawning_drone_borg`
- **Listed in:** [Jobs > complex_drone](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=spawning_drone_borg](https://www.stnewhorizons.org/economy.html?tab=jobs&select=spawning_drone_borg)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_roboticist`
- **File:** `STH_jobs.txt`

## Description

Utilising doses of nanites, nursery drones can ensure the continued growth of the Borg Collective.

## Resources

What this job produces and consumes:

- Category: Pop Assemblers
- **Upkeep:**
  - +3 Supplies
  - +1 Food
- **Produces:**
  - +1 Engineering Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](../resources/engineering_research.md) (`engineering_research`) +1
- **Upkeep:** [Supplies](../resources/consumer_goods.md) (`consumer_goods`) -3, [Food](../resources/food.md) (`food`) -1

## Modifiers

- **Planet Modifier:**
  - +30 Amenities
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
- The owner exists
- **The owner:**
  - Is Assimilator Tech: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 20
- **Less likely (x0.1)** if
  - **The planet:**
    - Has active modifier **Drone Population Controls**

## Provided by (9)

Buildings, districts and deposits whose modifiers add this job (`job_spawning_drone_borg_add`):

### Buildings (9)

- [Planetary Node Adjutant](../buildings/building_borg_capital_1.md) (`building_borg_capital_1`): +100 (planet modifier)
- [Local Node](../buildings/building_borg_capital_2.md) (`building_borg_capital_2`): +100 (planet modifier)
- [Prime Node](../buildings/building_borg_capital_3.md) (`building_borg_capital_3`): +100 (planet modifier)
- [Central Node](../buildings/building_borg_capital_4.md) (`building_borg_capital_4`): +100 (planet modifier)
- [Nexus Node](../buildings/building_borg_capital_5.md) (`building_borg_capital_5`): +100 (planet modifier)
- [Secondary Maturation Chamber](../buildings/space_building_nursery_1.md) (`space_building_nursery_1`): +100 (planet modifier)
- [Maturation Chamber](../buildings/space_building_nursery_2.md) (`space_building_nursery_2`): +200 (planet modifier)
- [Maturation Complex](../buildings/space_building_nursery_3.md) (`space_building_nursery_3`): +300 (planet modifier)
- [Nursery](../buildings/space_building_nursery_4.md) (`space_building_nursery_4`): +400 (planet modifier)

---

[Jobs index](index.md) | [All areas](../index.md)
