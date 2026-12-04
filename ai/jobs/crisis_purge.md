# Purging

- **Type:** Job
- **ID:** `crisis_purge`
- **Listed in:** [Jobs > purge](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=crisis_purge](https://www.stnewhorizons.org/economy.html?tab=jobs&select=crisis_purge)

## Info

- **Category:** `purge`
- **Capped by Modifier:** No
- **Icon:** `job_purge`
- **File:** `00_other_jobs.txt`

## Description

This pop is being purged in accordance with our policies.

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Global flag *"galactic_crisis_happened"* is set
- The planet exists
- The planet -> The controller exists
- **The planet -> The controller:**
  - Country type is **Swarm** OR Country type is **Ai Empire**
- **Any one of:**
  - **Not:** Target "custodian bot" exists
  - **All of:**
    - Target "custodian bot" exists
    - **None of the following:**
      - **The species:**
        - Is the same as Target "custodian bot"

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 0.01
- **More likely (x200)** if
  - The planet exists
  - The planet -> The controller exists
  - **The planet -> The controller:**
    - Country type is **Swarm** OR Country type is **Ai Empire**
- **More likely (x9999)** if
  - The planet exists
  - The planet -> The controller exists
  - **The planet -> The controller:**
    - Country type is **Swarm** OR Country type is **Ai Empire**

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
