# Forced Labor

- **Type:** Job
- **ID:** `purge_labor_camps`
- **Listed in:** [Jobs > purge](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=purge_labor_camps](https://www.stnewhorizons.org/economy.html?tab=jobs&select=purge_labor_camps)

## Info

- **Category:** `purge`
- **Capped by Modifier:** No
- **Icon:** `job_purge_labor_camps`
- **File:** `00_other_jobs.txt`

## Description

$purge_labor_camps_desc$

## Resources

What this job produces and consumes:

- Category: Being Purged
- **Produces:**
  - +3 Food
  - +3 Minerals

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +3, [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) +3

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

## Possible

Further conditions for a pop to work this job (`possible`):

- **Any one of:**
  - **Has Purge Type:**
    - Type: Forced Labor
    - Empire: Owner
  - Has Pop Group Flag: Event Purge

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
