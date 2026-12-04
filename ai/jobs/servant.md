# Servant

- **Type:** Job
- **ID:** `servant`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=servant](https://www.stnewhorizons.org/economy.html?tab=jobs&select=servant)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_servant`
- **File:** `00_other_jobs.txt`

## Description

Servants perform various menial domestic tasks and household work for their masters.

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - **The owner:**
      - **Not:** Has valid civic: **Oppressive Autocracy**
  - +400 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is sapient
- Is not being purged
- Is not being assimilated

## Possible

Further conditions for a pop to work this job (`possible`):

- Can Take Servant Job: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 0.01

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
