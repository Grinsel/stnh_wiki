# Gorn Infant

- **Type:** Job
- **ID:** `gorn_infant`
- **Listed in:** [Jobs > gorn_infant](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=gorn_infant](https://www.stnewhorizons.org/economy.html?tab=jobs&select=gorn_infant)

## Info

- **Category:** `gorn_infant`
- **Capped by Modifier:** No
- **Icon:** `job_mortal_initiate`
- **File:** `STH_event_jobs.txt`

## Description

The feral hatchlings of the Gorn, constantly fighting for dominance and a place within the adult hegemony.

## Resources

What this job produces and consumes:

- Category: Administrator Jobs
- **Produces:**
  - +2 Unity
  - +1 Influence

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Influence](https://www.stnewhorizons.org/ai/resources/influence.md) (`influence`) +1, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +200 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is sapient
- Is free
- Is not being purged
- Is not being assimilated

## Possible

Further conditions for a pop to work this job (`possible`):

- Has active modifier **Gorn Infant**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **More likely (x10000)** if Has active modifier **Gorn Infant**
- **Blocked** if
  - **Not:** Has active modifier **Gorn Infant**

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_gorn_infant_add`):

### Buildings (1)

- [Gorn Harvesting Compounds](https://www.stnewhorizons.org/ai/buildings/building_harvesting_gorn_1.md) (`building_harvesting_gorn_1`): +500 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
