# Overseer

- **Type:** Job
- **ID:** `alien_overseer`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=alien_overseer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=alien_overseer)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_enforcer`
- **File:** `STH_jobs.txt`

## Description

Overseers enforce the will of the authority on the planet, ensuring the population obeys.

## Resources

What this job produces and consumes:

- Category: Enforcer Jobs
- **Produces:**
  - +2 Unity
  - +1 Trained Officers

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trained Officers](https://www.stnewhorizons.org/ai/resources/sr_crew.md) (`sr_crew`) +1, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

- **Planet Modifier:**
  - +5 Stability
  - -30 Crime
  - +1% Pop Slave Bonus Workforce Mult
- **Country Modifier:**
  - +0% Empire Size from Districts
  - +2 Habitability
  - +0.25 Leader Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +1000 Amenities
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

- Has Pop Group Flag: Crystal Species

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 2000
- **Less likely (x0.001)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
