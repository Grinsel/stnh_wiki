# Xeno-Geologist

- **Type:** Job
- **ID:** `geologist`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=geologist](https://www.stnewhorizons.org/economy.html?tab=jobs&select=geologist)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_geologist`
- **File:** `14_grand_archive_jobs.txt`

## Description

An expert in the solid, liquid, and gaseous matters that make up celestial bodies.

## Resources

What this job produces and consumes:

- Category: Culture Worker Jobs
- **Upkeep:**
  - +4 Minerals
- **Produces:**
  - +5 Unity
  - +6 Engineering Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +6, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +5
- **Upkeep:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) -4

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Complex Specialist Job Check Trigger: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Job Weights Multiple Resources Modifier
- `JOB = true`
- `geologist = true`
- `RESOURCE1 = true`
- `unity = true`
- `WEIGHT1 = true`
- `0.5 = true`
- `RESOURCE2 = true`
- `engineering_research = true`
- `WEIGHT2 = true`
- `0.5 = true`
- **Less likely (x0.2)** if
  - Has Citizenship Rights: **no**
  - **Not:** Has trait **Mechanical**
- **More likely (x2)** if
  - **Has Living Standard:**
    - Type: Academic Privilege
- **Less likely (x0.1)** if Can Take Servant Job:
- **Less likely (x0.8)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_geologist_add`):

### Buildings (1)

- [Holo-Museum of Geology](https://www.stnewhorizons.org/ai/buildings/xeno_geology_holomuseum.md) (`xeno_geology_holomuseum`): +2 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
