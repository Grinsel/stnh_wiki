# Purging

- **Type:** Job
- **ID:** `purge_lithoid`
- **Listed in:** [Jobs > purge](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=purge_lithoid](https://www.stnewhorizons.org/economy.html?tab=jobs&select=purge_lithoid)

## Info

- **Category:** `purge`
- **Capped by Modifier:** No
- **Icon:** `job_purge_lithoid`
- **File:** `00_other_jobs.txt`

## Description

This pop is being purged in accordance with our policies.

## Resources

What this job produces and consumes:

- Category: Jobs
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has valid civic: **Fanatic Purifiers**
  - +2 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is being purged

## Possible

Further conditions for a pop to work this job (`possible`):

- **Any one of:**
  - **Has Citizenship Type:**
    - Type: Undesirables
    - Empire: Owner
  - **Has Citizenship Type:**
    - Type: Undesirables
    - Empire: Owner
  - Has Pop Group Flag: Event Purge
- Is Lithoid: **yes**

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

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
