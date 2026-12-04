# Protector

- **Type:** Job
- **ID:** `fotd_protectors`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=fotd_protectors](https://www.stnewhorizons.org/economy.html?tab=jobs&select=fotd_protectors)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_enforcer`
- **File:** `00_other_jobs.txt`

## Description

So that the majority can rest peacefully and enjoy their lives of extravagance, these rough individuals stand ready in the night to visit violence on those who would do them harm.

## Modifiers

- **Planet Modifier:**
  - -5 Crime
  - +1 Defense Armies
  - +2 Stability

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **The owner:**
  - Is a primitive civilization
  - Has origin **Fear of the Dark**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 0.1
- **Less likely (x0.01)** if
  - The planet exists
  - The planet -> The controller exists
  - **The planet -> The controller:**
    - Country type is **Swarm** OR Country type is **Ai Empire**

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
