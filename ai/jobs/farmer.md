# Farmer

- **Type:** Job
- **ID:** `farmer`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=farmer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=farmer)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_farmer`
- **File:** `STH_worker_jobs.txt`

## Description

A farmer is one who is engaged in agriculture, raising living organisms for food or raw materials.

## Resources

What this job produces and consumes:

- Category: Farming Jobs
- **Produces:**
  - +6 Food

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +6

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has valid civic: **Agrarian Idyll**
  - **Modifier:**
    - +200 Amenities

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **Hidden Trigger:**
  - The owner exists
- **The owner:**
  - Does not have a drone authority

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 15
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `farmer = true`
- `RESOURCE = true`
- `food = true`
- **More likely (x1.1)** if Is Strong Species:
- **More likely (x3)** if
  - The planet exists
  - **The planet:**
    - Has Available Jobs: Farmer
  - The owner exists
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Food
      - Value: fewer than 10

## Provided by (3)

Buildings, districts and deposits whose modifiers add this job (`job_farmer_add`):

### Buildings (2)

- [Food Conglomerate](https://www.stnewhorizons.org/ai/buildings/building_food_conglomerate.md) (`building_food_conglomerate`): +300 (triggered planet modifier, only while its condition is met)
- [Ranch](https://www.stnewhorizons.org/ai/buildings/building_north_ranch.md) (`building_north_ranch`): +500 (planet modifier)

### Deposits (1)

- [Botanical Wing](https://www.stnewhorizons.org/ai/deposits/d_helix_botanical.md) (`d_helix_botanical`): +300 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
