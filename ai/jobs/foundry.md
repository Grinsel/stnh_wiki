# Factory Worker

- **Type:** Job
- **ID:** `foundry`
- **Listed in:** [Jobs > worker](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=foundry](https://www.stnewhorizons.org/economy.html?tab=jobs&select=foundry)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_foundry`
- **File:** `STH_jobs.txt`

## Description

Workers manufacture complex goods via operation of heavy machinery.

## Resources

What this job produces and consumes:

- Category: Metallurgist Jobs
- **Upkeep:**
  - +3 Minerals
- **Produces:**
  - +4 Alloys

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Alloys](../resources/alloys.md) (`alloys`) +4
- **Upkeep:** [Minerals](../resources/minerals.md) (`minerals`) -3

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
  - Is not a Gestalt Consciousness

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `foundry = true`
- `RESOURCE = true`
- `alloys = true`
- **More likely (x2)** if Can Take Servant Job:

## Provided by (10)

Buildings, districts and deposits whose modifiers add this job (`job_foundry_add`):

### Buildings (9)

- [Industrial Complex](../buildings/building_forge_capital_3.md) (`building_forge_capital_3`): +600 (planet modifier)
- [Alloy Foundries](../buildings/building_foundry_1.md) (`building_foundry_1`): +100 (planet modifier)
- [Alloy Mega-Forges](../buildings/building_foundry_2.md) (`building_foundry_2`): +200 (planet modifier)
- [Alloy Forge Complex](../buildings/building_foundry_3.md) (`building_foundry_3`): +300 (planet modifier)
- [Rura Penthe Penal HQ](../buildings/building_penal_capital_rure_2.md) (`building_penal_capital_rure_2`): +100 (planet modifier)
- [Rura Penthe Penal Complex](../buildings/building_penal_capital_rure_3.md) (`building_penal_capital_rure_3`): +300 (planet modifier)
- [Rura Penthe Penal Citadel](../buildings/building_penal_capital_rure_4.md) (`building_penal_capital_rure_4`): +800 (planet modifier)
- [Overseer Administration](../buildings/building_penal_slave_colony_2.md) (`building_penal_slave_colony_2`): +200 (planet modifier)
- [Hunter's Cabin](../buildings/building_wilderness_capital_2.md) (`building_wilderness_capital_2`): +100 (planet modifier)

### Deposits (1)

- [Industrial Wing](../deposits/d_helix_industry.md) (`d_helix_industry`): +100 (planet modifier)

---

[Jobs index](index.md) | [All areas](../index.md)
