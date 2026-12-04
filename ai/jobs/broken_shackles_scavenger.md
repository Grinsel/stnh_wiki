# Scavenger

- **Type:** Job
- **ID:** `broken_shackles_scavenger`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=broken_shackles_scavenger](https://www.stnewhorizons.org/economy.html?tab=jobs&select=broken_shackles_scavenger)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_broken_shackles_scavenger`
- **File:** `09_first_contact_jobs.txt`

## Description

Scavengers explore the ruins of the Crashed Slaver Ship for anything of value.

## Resources

What this job produces and consumes:

- Category: Researcher Jobs
- **Produces:**
  - +1 Alloys
  - +0.5 Physics Research
  - +0.5 Engineering Research
  - +0.5 Society Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) +1, [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +0.5, [Physics Research](https://www.stnewhorizons.org/ai/resources/physics_research.md) (`physics_research`) +0.5, [Society Research](https://www.stnewhorizons.org/ai/resources/society_research.md) (`society_research`) +0.5

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +200 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`
- **Triggered Country Modifier:**
  - **Modifier:**
    - +1.1 Naval Capacity
  - Mult: Planet.Modifier:Job Researcher Naval Cap Add

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has Planet: **yes**
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- *Never*

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
