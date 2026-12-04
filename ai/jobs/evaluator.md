# Evaluator

- **Type:** Job
- **ID:** `evaluator`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=evaluator](https://www.stnewhorizons.org/economy.html?tab=jobs&select=evaluator)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_roboticist`
- **File:** `STH_jobs.txt`

## Description

Signals to and from the Drones must be amplified, analyzed and cleaned of deviancy.

## Resources

What this job produces and consumes:

- Category: Culture Worker Jobs
- **Upkeep:**
  - +2 Energy Credits
- **Produces:**
  - +4 Unity
  - +1.5 Society Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +1.5, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +4
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Triggered Planet Modifier:**
  - +3 Amenities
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

- Can Think: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `evaluator = true`
- `RESOURCE = true`
- `unity = true`
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`

## Provided by (4)

Buildings, districts and deposits whose modifiers add this job (`job_evaluator_add`):

### Buildings (4)

- [Uplink Node](https://www.stnewhorizons.org/ai/buildings/building_alpha_hub_1.md) (`building_alpha_hub_1`): +200 (planet modifier)
- [Network Junction](https://www.stnewhorizons.org/ai/buildings/building_alpha_hub_2.md) (`building_alpha_hub_2`): +300 (planet modifier)
- [System Conflux](https://www.stnewhorizons.org/ai/buildings/building_alpha_hub_3.md) (`building_alpha_hub_3`): +400 (planet modifier)
- [Alpha Hub](https://www.stnewhorizons.org/ai/buildings/building_alpha_hub_4.md) (`building_alpha_hub_4`): +500 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
