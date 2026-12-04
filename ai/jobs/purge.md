# Purging

- **Type:** Job
- **ID:** `purge`
- **Listed in:** [Jobs > purge](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=purge](https://www.stnewhorizons.org/economy.html?tab=jobs&select=purge)

## Info

- **Category:** `purge`
- **Capped by Modifier:** No
- **Icon:** `job_purge`
- **File:** `00_other_jobs.txt`

## Description

This pop is being purged in accordance with our policies.

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has origin **Evolutionary Predators**
  - *Monthly Adaptive Evolution Situation Progress: +0.1*

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is being purged
- Is Robotic: **no**

## Possible

Further conditions for a pop to work this job (`possible`):

- **Any one of:**
  - **None of these:**
    - **Has Purge Type:**
      - Empire: Owner
      - Type: Processing
    - **Has Purge Type:**
      - Empire: Owner
      - Type: Forced Labor
    - **Has Purge Type:**
      - Empire: Owner
      - Type: Chemical Processing
  - Has Pop Group Flag: Event Purge
- Is Lithoid: **no**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 0.01
- **More likely (x200)** if
  - The planet exists
  - The planet -> The controller exists
  - **Any one of:**
    - Has Pop Group Flag: Event Purge
    - **The planet -> The controller:**
      - Country type is **Swarm** OR Country type is **Ai Empire**
- **More likely (x9999)** if Has Pop Group Flag: Event Purge
- **More likely (x9999)** if
  - The planet exists
  - The planet -> The controller exists
  - **The planet -> The controller:**
    - Country type is **Swarm** OR Country type is **Ai Empire**

## Custom tooltips (1)

Tooltip texts attached to the conditions above (shown in game when a condition applies or fails):

- Modifiers, tooltip: "Monthly Adaptive Evolution Situation Progress: +0.1" (`evolutionary_predators_pops_tt`)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
