# Warrior Drone

- **Type:** Job
- **ID:** `warrior_drone`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=warrior_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=warrior_drone)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_soldier`
- **File:** `STH_gestalt_jobs.txt`

## Description

Warrior drones are equipped with strategic and tactical upgrades, allowing them to control large amounts of drones over a vast area for use in battle.

## Modifiers

- **Planet Modifier:**
  - +1 Defense Armies
- **Country Modifier:**
  - +0.66 Naval Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The planet:**
      - Has active modifier **Compliance Protocols** OR Has active modifier **Hunter-Killer Drones**
  - **Modifier:**
    - +5 Stability
- **Triggered Country Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Is Assimilator Tech: **yes**
  - +1.1 Naval Capacity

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

- Base priority: 1

## Provided by (15)

Buildings, districts and deposits whose modifiers add this job (`job_warrior_drone_add`):

### Buildings (13)

- [Local Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_2.md) (`building_borg_capital_2`): +100 (planet modifier)
- [Prime Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_3.md) (`building_borg_capital_3`): +100 (planet modifier)
- [Central Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_4.md) (`building_borg_capital_4`): +100 (planet modifier)
- [Nexus Node](https://www.stnewhorizons.org/ai/buildings/building_borg_capital_5.md) (`building_borg_capital_5`): +100 (planet modifier)
- [Deployment Post](https://www.stnewhorizons.org/ai/buildings/building_deployment_post.md) (`building_deployment_post`): +100 (planet modifier)
- [Administrative Array](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_2.md) (`building_machine_capital_2`): +200 (planet modifier)
- [Regional Node](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_3.md) (`building_machine_capital_3`): +200 (planet modifier)
- [Central Processor](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_4.md) (`building_machine_capital_4`): +200 (planet modifier)
- [Primary Nexus](https://www.stnewhorizons.org/ai/buildings/building_machine_capital_5.md) (`building_machine_capital_5`): +200 (planet modifier)
- [Local Defense Node](https://www.stnewhorizons.org/ai/buildings/building_military_camp_borg_1.md) (`building_military_camp_borg_1`): +200 (planet modifier)
- [Planetary Defense Node](https://www.stnewhorizons.org/ai/buildings/building_military_camp_borg_2.md) (`building_military_camp_borg_2`): +300 (planet modifier)
- [System Defense Node](https://www.stnewhorizons.org/ai/buildings/building_military_camp_borg_3.md) (`building_military_camp_borg_3`): +400 (planet modifier)
- [Sector Defense Node](https://www.stnewhorizons.org/ai/buildings/building_military_camp_borg_4.md) (`building_military_camp_borg_4`): +500 (planet modifier)

### Districts (2)

- [Drone Hive](https://www.stnewhorizons.org/ai/districts/district_habitation_node.md) (`district_habitation_node`): +100 (triggered planet modifier, only while its condition is met)
- [Central Nexus](https://www.stnewhorizons.org/ai/districts/district_nexus.md) (`district_nexus`): +1 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
