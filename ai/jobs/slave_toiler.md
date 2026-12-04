# Toiler

- **Type:** Job
- **ID:** `slave_toiler`
- **Listed in:** [Jobs > worker](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=slave_toiler](https://www.stnewhorizons.org/economy.html?tab=jobs&select=slave_toiler)

## Info

- **Category:** `worker`
- **Capped by Modifier:** No
- **Icon:** `job_primitive_laborer`
- **File:** `00_other_jobs.txt`

## Description

Toilers perform the grueling menial labor required to keep crude infrastructure of the Thrall-World running.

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

- Is enslaved
- Has Planet: **yes**
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- **The planet:**
  - Has active modifier **Thrall-World**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 0.01

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
