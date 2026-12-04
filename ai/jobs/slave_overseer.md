# Overseer

- **Type:** Job
- **ID:** `slave_overseer`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=slave_overseer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=slave_overseer)

## Info

- **Category:** `worker`
- **Capped by Modifier:** Yes
- **Icon:** `job_enforcer`
- **File:** `00_other_jobs.txt`

## Description

These relatively privileged slaves keep their less fortunate brethren in line.

## Resources

What this job produces and consumes:

- Category: Enforcer Jobs

## Modifiers

- **Planet Modifier:**
  - -25 Crime
  - +2 Defense Armies
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Is Pleasure Seeker: **yes**
  - +500 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Is enslaved
- Has Planet: **yes**
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **The planet:**
  - Has active modifier **Thrall-World**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
