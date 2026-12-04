# Xenogeologist Drone

- **Type:** Job
- **ID:** `drone_geologist`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=drone_geologist](https://www.stnewhorizons.org/economy.html?tab=jobs&select=drone_geologist)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** No
- **Icon:** `job_geologist`
- **File:** `14_grand_archive_jobs.txt`

## Description

An expert in the solid, liquid, and gaseous matters that make up celestial bodies.

## Resources

What this job produces and consumes:

- Category: Evaluator Jobs
- **Upkeep:**
  - +4 Minerals
- **Produces:**
  - +6 Unity
  - +6 Engineering Research

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) +6, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +6
- **Upkeep:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) -4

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

- Base priority: 10
- Mult: Value:Job Weights Multiple Resources Modifier
- `JOB = true`
- `drone_geologist = true`
- `RESOURCE1 = true`
- `unity = true`
- `WEIGHT1 = true`
- `0.5 = true`
- `RESOURCE2 = true`
- `engineering_research = true`
- `WEIGHT2 = true`
- `0.5 = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
