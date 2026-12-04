# Tertiary Adjunct

- **Type:** Job
- **ID:** `maintenance_drone_borg`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=maintenance_drone_borg](https://www.stnewhorizons.org/economy.html?tab=jobs&select=maintenance_drone_borg)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** No
- **Icon:** `job_manager`
- **File:** `STH_gestalt_jobs.txt`

## Description

Better than a quaternary adjunct, but not as good as a secondary adjunct.

## Resources

What this job produces and consumes:

- Category: Jobs
- **Produces:**
  - +1 Energy Credits
  - +1 Trade

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +1, [Trade](https://www.stnewhorizons.org/ai/resources/trade.md) (`trade`) +1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +400 Amenities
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

- The owner exists
- **The owner:**
  - Is Assimilator Tech: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 3
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_maintenance_drone_borg_add`):

### Buildings (1)

- [Hydrolytic Neutron Enricher](https://www.stnewhorizons.org/ai/buildings/building_borg_neutron_enricher.md) (`building_borg_neutron_enricher`): +100 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
