# Honoured First

- **Type:** Job
- **ID:** `honored_first`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=honored_first](https://www.stnewhorizons.org/economy.html?tab=jobs&select=honored_first)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_soldier`
- **File:** `STH_jobs.txt`

## Description

Those who are Firsts among Firsts are known as Honoured Firsts.

## Resources

What this job produces and consumes:

- Category: Soldier Jobs
- **Upkeep:**
  - +2 Supplies
- **Produces:**
  - +12 Trained Officers
  - +3 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Trained Officers](https://www.stnewhorizons.org/ai/resources/sr_crew.md) (`sr_crew`) +12, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +3
- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -2

## Modifiers

- **Planet Modifier:**
  - -20 Crime
  - +1 Defense Armies
- **Country Modifier:**
  - +0.11 Naval Capacity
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

- Species class is **Gene-Engineered**
- The owner exists
- **The owner:**
  - Is Dominion Job Empire: **yes**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 100

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_honored_first_add`):

### Buildings (1)

- [The Great Link](https://www.stnewhorizons.org/ai/buildings/building_link_capital_2.md) (`building_link_capital_2`): +200 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
