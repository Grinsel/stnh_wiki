# Biomass Gatherer

- **Type:** Job
- **ID:** `farmer_undine`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=farmer_undine](https://www.stnewhorizons.org/economy.html?tab=jobs&select=farmer_undine)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_farmer`
- **File:** `STH_jobs.txt`

## Description

The Undine are experts in manipulating the unique properties of Fluidic Space.

## Resources

What this job produces and consumes:

- Category: Farming Jobs
- **Produces:**
  - **Trigger:**
    - **The planet:**
      - Is Bio Claimed Planet: **yes**
  - +25 Food

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +25

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **The species:**
  - Species flag *"fluidic_species"* is set

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 50
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `farmer_undine = true`
- `RESOURCE = true`
- `food = true`
- **More likely (x1.2)** if Is Strong Species:
- **More likely (x2)** if
  - The owner exists
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Food
      - Value: fewer than 0
- **More likely (x5)** if
  - The owner exists
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Food
      - Value: fewer than 10

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_farmer_undine_add`):

### Districts (1)

- [Bio Cultivation Zone](https://www.stnewhorizons.org/ai/districts/district_farming_undine.md) (`district_farming_undine`): +200 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
