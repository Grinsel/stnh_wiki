# Overseer

- **Type:** Job
- **ID:** `fe_overseer`
- **Listed in:** [Jobs > precursor](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=fe_overseer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=fe_overseer)

## Info

- **Category:** `precursor`
- **Capped by Modifier:** Yes
- **Icon:** `job_administrator`
- **File:** `07_fallen_empire_jobs.txt`

## Description

The stalwart few have rejected lives of luxury in favor of public service. It is up to them to oversee and guide the remnants of their ancient civilization.

## Modifiers

- **Planet Modifier:**
  - +5 Stability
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
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is the same species as The owner

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- **Less likely (x0.01)** if
  - The planet exists
  - The planet -> The controller exists
  - **The planet -> The controller:**
    - Country type is **Swarm** OR Country type is **Ai Empire**

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
