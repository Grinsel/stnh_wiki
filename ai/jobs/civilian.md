# Civilian

- **Type:** Job
- **ID:** `civilian`
- **Listed in:** [Jobs > civilian](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=civilian](https://www.stnewhorizons.org/economy.html?tab=jobs&select=civilian)

## Info

- **Category:** `civilian`
- **Capped by Modifier:** No
- **Icon:** `job_civilian`
- **File:** `00_other_jobs.txt`

## Description

The segment of our population not currently engaged in employment, education or training. Will travel for work.

## Resources

What this job produces and consumes:

- Category: Civilian Jobs
- **Produces:**
  - +1 Trade

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trade](https://www.stnewhorizons.org/ai/resources/trade.md) (`trade`) +1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has adopted tradition **Trickle Up Economics**
  - +100 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **Hidden Trigger:**
  - The owner exists
- **The owner:**
  - Is Gestalt Country: **no**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 0

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
