# Miner

- **Type:** Job
- **ID:** `miner`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=miner](https://www.stnewhorizons.org/economy.html?tab=jobs&select=miner)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_miner`
- **File:** `STH_jobs.txt`

## Description

Drills and tunnels still require trained miners in order to extract material.

## Resources

What this job produces and consumes:

- Category: Mining Jobs
- **Upkeep:**
  - +1 Energy Credits
- **Produces:**
  - +7 Minerals

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) +7
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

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

## Possible

Further conditions for a pop to work this job (`possible`):

- **Hidden Trigger:**
  - The owner exists
- **The owner:**
  - Does not have a drone authority

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 15
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `miner = true`
- `RESOURCE = true`
- `minerals = true`
- **More likely (x10)** if
  - Is enslaved
  - Can Take Servant Job: **no**
  - **None of the following:**
    - **Has Slavery Type:**
      - Type: Indentured Servitude
- **Less likely (x0.25)** if Can Take Servant Job:
- **More likely (x2)** if
  - **The species:**
    - Species flag *"strong_species"* is set
- **More likely (x3)** if
  - The planet exists
  - **The planet:**
    - Has Available Jobs: Miner
  - The owner exists
  - **The owner:**
    - **Has Monthly Income:**
      - Resource: Minerals
      - Value: fewer than 10

## Provided by (7)

Buildings, districts and deposits whose modifiers add this job (`job_miner_add`):

### Buildings (7)

- [Rura Penthe Penal HQ](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_2.md) (`building_penal_capital_rure_2`): +100 (planet modifier)
- [Rura Penthe Penal Complex](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_3.md) (`building_penal_capital_rure_3`): +300 (planet modifier)
- [Rura Penthe Penal Citadel](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_rure_4.md) (`building_penal_capital_rure_4`): +2400 (planet modifier)
- [Overseer Administration](https://www.stnewhorizons.org/ai/buildings/building_penal_slave_colony_2.md) (`building_penal_slave_colony_2`): +100 (planet modifier)
- [Private Mining Consortium](https://www.stnewhorizons.org/ai/buildings/building_private_mining_consortium.md) (`building_private_mining_consortium`): +100 (triggered planet modifier, only while its condition is met)
- [Hunter's Cabin](https://www.stnewhorizons.org/ai/buildings/building_wilderness_capital_2.md) (`building_wilderness_capital_2`): +100 (planet modifier)
- [Experimental Crater](https://www.stnewhorizons.org/ai/buildings/holding_experimental_crater.md) (`holding_experimental_crater`): +3 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
