# Dilithium Miner

- **Type:** Job
- **ID:** `crystal_miner`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=crystal_miner](https://www.stnewhorizons.org/economy.html?tab=jobs&select=crystal_miner)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_miner`
- **File:** `STH_jobs.txt`

## Description

Mining the raw Dilithium from the surface of a world is a hazardous job.

## Resources

What this job produces and consumes:

- Category: Mining Jobs
- **Produces:**
  - +15 Dilithium

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Dilithium](https://www.stnewhorizons.org/ai/resources/sr_dilithium.md) (`sr_dilithium`) +15

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - **Has Councilor:**
      - Councilor: Chairman of Mines
  - +0.05 Stability
  - Mult: Value:Councilor Level
  - `TYPE = true`
  - `councilor_mining_guilds = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 200
- **More likely (x100)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Battle Thralls

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
