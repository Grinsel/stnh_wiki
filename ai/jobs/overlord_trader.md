# Overlord Trader

- **Type:** Job
- **ID:** `overlord_trader`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_trader](https://www.stnewhorizons.org/economy.html?tab=jobs&select=overlord_trader)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** Yes
- **Icon:** `job_overlord_trader`
- **File:** `08_overlord_jobs.txt`

## Description

Traders who specialize in selling foreign goods at the local domestic market.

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

- Complex Specialist Job Check Trigger: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 200

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_overlord_trader_add`):

### Buildings (1)

- [Emporium](https://www.stnewhorizons.org/ai/buildings/holding_emporium.md) (`holding_emporium`): +200 (triggered planet modifier, only while its condition is met)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
