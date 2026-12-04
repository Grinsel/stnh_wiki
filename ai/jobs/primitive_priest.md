# Cleric

- **Type:** Job
- **ID:** `primitive_priest`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_priest](https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_priest)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** Yes
- **Icon:** `job_primitive_priest`
- **File:** `05_primitive_jobs.txt`

## Description

Spiritual leaders and preachers who conduct religious ceremonies and oversee all matters concerning faith.

## Resources

What this job produces and consumes:

- Category: Jobs
- **Produces:**
  - +1 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +1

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
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **The owner:**
  - Is a primitive civilization
  - Country flag *"bronze_age"* is set OR Country flag *"iron_age"* is set OR Country flag *"late_medieval_age"* is set OR Country flag *"renaissance_age"* is set OR Country flag *"steam_age"* is set

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`
- **More likely (x6)** if Is Spiritualist
- **Blocked** if Is Materialist

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
