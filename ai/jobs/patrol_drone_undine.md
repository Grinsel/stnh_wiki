# Order Drone

- **Type:** Job
- **ID:** `patrol_drone_undine`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=patrol_drone_undine](https://www.stnewhorizons.org/economy.html?tab=jobs&select=patrol_drone_undine)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_enforcer`
- **File:** `STH_jobs.txt`

## Description

Ensures order within the Hive and that all members work for the good of the species.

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
  - -30 Crime
  - +5 Stability
- **Triggered Country Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Country flag *"sth_has_tech_society_12661"* is set
  - **Modifier:**
    - +0.55 Naval Capacity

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
- **More likely (x10)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Battle Thralls

## Provided by (9)

Buildings, districts and deposits whose modifiers add this job (`job_patrol_drone_undine_add`):

### Buildings (9)

- [Organic Holding Pens](https://www.stnewhorizons.org/ai/buildings/building_organic_holding_pens.md) (`building_organic_holding_pens`): +500 (planet modifier)
- [Planetary Hive Centre](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_2.md) (`building_undine_capital_2`): +100 (planet modifier)
- [Planetary Hive Complex](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_3.md) (`building_undine_capital_3`): +100 (planet modifier)
- [Planetary Hive Node](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_4.md) (`building_undine_capital_4`): +100 (planet modifier)
- [Planetary Hive Nexus](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_5.md) (`building_undine_capital_5`): +100 (planet modifier)
- [Hive Order Depot](https://www.stnewhorizons.org/ai/buildings/building_undine_police_hive_1.md) (`building_undine_police_hive_1`): +200 (triggered planet modifier, only while its condition is met)
- [Hive Order Node](https://www.stnewhorizons.org/ai/buildings/building_undine_police_hive_2.md) (`building_undine_police_hive_2`): +400 (triggered planet modifier, only while its condition is met)
- [Hive Order Segment](https://www.stnewhorizons.org/ai/buildings/building_undine_police_hive_3.md) (`building_undine_police_hive_3`): +600 (triggered planet modifier, only while its condition is met)
- [Hive Order Complex](https://www.stnewhorizons.org/ai/buildings/building_undine_police_hive_4.md) (`building_undine_police_hive_4`): +800 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
