# Replicator

- **Type:** Job
- **ID:** `overlord_replicator`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_replicator](https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_replicator)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_overlord_replicator`
- **File:** `08_overlord_jobs.txt`

## Description

Replicators produce new components to install into new Automated Personnel Units.

## Resources

What this job produces and consumes:

- Category: Pop Assemblers
- **Upkeep:**
  - +1 Alloys

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) -1

## Modifiers

- **Planet Modifier:**
  - +1 Pop Assembly

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Can Think: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1300
- **Less likely (x0.01)** if
  - The planet exists
  - The planet -> The controller exists
  - **The planet -> The controller:**
    - Country type is **Swarm** OR Country type is **Ai Empire**

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
