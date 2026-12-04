# Preacher

- **Type:** Job
- **ID:** `low_tech_priest`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=low_tech_priest](https://www.stnewhorizons.org/economy.html?tab=jobs&select=low_tech_priest)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** Yes
- **Icon:** `job_low_tech_priest`
- **File:** `09_first_contact_jobs.txt`

## Description

Our preachers remind us that freedom is a divine right; united in faith, we find our common strength.

## Resources

What this job produces and consumes:

- Category: Priest Jobs
- **Upkeep:**
  - +1 Supplies
- **Produces:**
  - +2 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -1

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

## Possible

Further conditions for a pop to work this job (`possible`):

- **The owner:**
  - Is Low Tech Start: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `low_tech_priest = true`
- `RESOURCE = true`
- `unity = true`
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
