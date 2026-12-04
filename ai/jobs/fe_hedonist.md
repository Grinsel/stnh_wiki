# Hedonist

- **Type:** Job
- **ID:** `fe_hedonist`
- **Listed in:** [Jobs > precursor](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=fe_hedonist](https://www.stnewhorizons.org/economy.html?tab=jobs&select=fe_hedonist)

## Info

- **Category:** `precursor`
- **Capped by Modifier:** No
- **Icon:** `job_fe_hedonist`
- **File:** `07_fallen_empire_jobs.txt`

## Description

A life of total opulence, where every possible material need or desire can be satisfied.

## Resources

What this job produces and consumes:

- Category: Jobs
- **Produces:**
  - +1 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +1

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **The owner:**
  - **None of these:**
    - Is a Machine Empire
    - Is a Hive Mind
    - Is Fanatic Spiritualist: **yes**
- Is the same species as The owner

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1
- **Less likely (x0.01)** if
  - The planet exists
  - The planet -> The controller exists
  - **The planet -> The controller:**
    - Country type is **Swarm** OR Country type is **Ai Empire**

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
