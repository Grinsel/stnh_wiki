# Guardian

- **Type:** Job
- **ID:** `fe_guardian_bot`
- **Listed in:** [Jobs > precursor](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=fe_guardian_bot](https://www.stnewhorizons.org/economy.html?tab=jobs&select=fe_guardian_bot)

## Info

- **Category:** `precursor`
- **Capped by Modifier:** Yes
- **Icon:** `job_soldier`
- **File:** `07_fallen_empire_jobs.txt`

## Description

These ancient machines maintain a ceaseless vigil over the expired remains of billions of cryogenically frozen sapients.

## Modifiers

- **Planet Modifier:**
  - -25 Crime

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **The owner:**
  - Is a Machine Empire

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
