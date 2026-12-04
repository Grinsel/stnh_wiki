# Distribution Drone

- **Type:** Job
- **ID:** `overlord_trader_drone`
- **Listed in:** [Jobs > complex_drone](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_trader_drone](https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_trader_drone)

## Info

- **Category:** `complex_drone`
- **Capped by Modifier:** Yes
- **Icon:** `job_overlord_trader`
- **File:** `08_overlord_jobs.txt`

## Description

A distribution drone which specializes in redistributing foreign goods among its peers for maximum efficiency.

## Resources

What this job produces and consumes:

- Category: Overlord Traders
- **Upkeep:**
  - +7 Energy Credits

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -7

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +1000 Amenities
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

## Possible

Further conditions for a pop to work this job (`possible`):

- Can Think: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 200

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
