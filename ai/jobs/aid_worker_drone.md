# Aid Worker

- **Type:** Job
- **ID:** `aid_worker_drone`
- **Listed in:** [Jobs > simple_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=aid_worker_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=aid_worker_drone)

## Info

- **Category:** `simple_drone`
- **Capped by Modifier:** Yes
- **Icon:** `job_aid_worker`
- **File:** `08_overlord_jobs.txt`

## Description

Aid workers bring foreign knowledge and goods to improve the lives of the local population, in ways often overlooked by the domestic government.

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +500 Amenities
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

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 200

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
