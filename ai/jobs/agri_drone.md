# Agri Drone

- **Type:** Job
- **ID:** `agri_drone`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=agri_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=agri_drone)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_farmer`
- **File:** `STH_gestalt_jobs.txt`

## Description

Temperature sensors and nutrient injectors allow Agri Drones to ensure drones are kept in optimum nutrition balance.

## Resources

What this job produces and consumes:

- Category: Farming Jobs
- **Produces:**
  - +6 Food

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +6

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 15
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `farmer = true`
- `RESOURCE = true`
- `food = true`
- **More likely (x1.25)** if
  - The owner exists
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Food
      - Value: fewer than 10

## Provided by (5)

Buildings, districts and deposits whose modifiers add this job (`job_agri_drone_add`):

### Buildings (5)

- [Fertiliser Collector](https://www.stnewhorizons.org/ai/buildings/building_collector_soil_1.md) (`building_collector_soil_1`): +100 (triggered planet modifier, only while its condition is met)
- [Planetary Hive Centre](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_2.md) (`building_undine_capital_2`): +100 (planet modifier)
- [Planetary Hive Complex](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_3.md) (`building_undine_capital_3`): +100 (planet modifier)
- [Planetary Hive Node](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_4.md) (`building_undine_capital_4`): +100 (planet modifier)
- [Planetary Hive Nexus](https://www.stnewhorizons.org/ai/buildings/building_undine_capital_5.md) (`building_undine_capital_5`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
