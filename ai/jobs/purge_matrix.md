# Chemical Processing

- **Type:** Job
- **ID:** `purge_matrix`
- **Listed in:** [Jobs > purge](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=purge_matrix](https://www.stnewhorizons.org/economy.html?tab=jobs&select=purge_matrix)

## Info

- **Category:** `purge`
- **Capped by Modifier:** No
- **Icon:** `job_purge_matrix`
- **File:** `00_other_jobs.txt`

## Description

$purge_matrix_desc$

## Resources

What this job produces and consumes:

- Category: Being Purged
- **Produces:**
  - +6 Energy Credits

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +6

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
- Is Robotic: **no**
- Is being purged

## Possible

Further conditions for a pop to work this job (`possible`):

- **Any one of:**
  - **Has Purge Type:**
    - Type: Chemical Processing
    - Empire: Owner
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
