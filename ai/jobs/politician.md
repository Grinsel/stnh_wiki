# Politician

- **Type:** Job
- **ID:** `politician`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=politician](https://www.stnewhorizons.org/economy.html?tab=jobs&select=politician)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_administrator`
- **File:** `STH_ruler_jobs.txt`

## Description

The government of an entire colony is a daunting task that requires dedicated and highly trained individuals.

## Resources

What this job produces and consumes:

- Category: Politician Jobs
- **Upkeep:**
  - +0.5 Supplies
- **Produces:**
  - +6 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +6
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -0.5

## Modifiers

- **Planet Modifier:**
  - +300 Amenities

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `politician = true`
- `RESOURCE = true`
- `unity = true`
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- **Less likely (x0.1)** if
  - Has Citizenship Rights: **no**
  - **Not:** Has trait **Mechanical**
- **Less likely (x0.01)** if
  - The planet exists
  - The planet -> The controller exists
  - **The planet -> The controller:**
    - Country type is **Swarm** OR Country type is **Ai Empire**

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_politician_add`):

### Buildings (1)

- [Federation Embassy](https://www.stnewhorizons.org/ai/buildings/holding_embassy_fed.md) (`holding_embassy_fed`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
