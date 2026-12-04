# Aid Worker

- **Type:** Job
- **ID:** `aid_worker`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=aid_worker](https://www.stnewhorizons.org/economy.html?tab=jobs&select=aid_worker)

## Info

- **Category:** `worker`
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

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_aid_worker_add`):

### Buildings (1)

- [Aid Agency](https://www.stnewhorizons.org/ai/buildings/holding_aid_agency.md) (`holding_aid_agency`): +200 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
