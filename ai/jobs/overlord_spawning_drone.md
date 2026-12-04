# Spawning Drone

- **Type:** Job
- **ID:** `overlord_spawning_drone`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_spawning_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_spawning_drone)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_overlord_spawning_drone`
- **File:** `08_overlord_jobs.txt`

## Description

The process of growing new organics is a difficult one, but specialised spawning drones enable growth.

## Resources

What this job produces and consumes:

- Category: Pop Assemblers
- **Upkeep:**
  - **Trigger:**
    - The planet -> Assembling Species exists
    - **The planet -> Assembling Species:**
      - Is Lithoid: **no**
  - +5 Food

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) -5

## Modifiers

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

- Can Think: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1300
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- **Less likely (x0.5)** if
  - **The planet:**
    - Has active modifier **Drone Population Controls**
- **Less likely (x0.01)** if
  - The planet exists
  - The planet -> The controller exists
  - **The planet -> The controller:**
    - Country type is **Swarm** OR Country type is **Ai Empire**

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
