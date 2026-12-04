# Entertainer

- **Type:** Job
- **ID:** `primitive_entertainer`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_entertainer](https://www.stnewhorizons.org/economy.html?tab=jobs&select=primitive_entertainer)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** Yes
- **Icon:** `job_entertainer`
- **File:** `05_primitive_jobs.txt`

## Description

Celebrities and media personalities that provide entertainment and distraction from day-to-day life.

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +800 Amenities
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
  - Country flag *"atomic_age"* is set OR Country flag *"early_space_age"* is set

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- Mult: Value:Scripted Modifier Job Weight Mult
- `MODIFIER = true`
- `pop_job_amenities_mult = true`

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
