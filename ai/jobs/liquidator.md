# Liquidator

- **Type:** Job
- **ID:** `liquidator`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=liquidator](https://www.stnewhorizons.org/economy.html?tab=jobs&select=liquidator)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_merchant`
- **File:** `STH_jobs.txt`

## Description

A Liquidator is a feared position within the Ferengi Alliance as they are agents of the Ferengi Commerce Authority. They are answerable to the Board of Liquidators who are part of that Authority, itself headed by the Chief Liquidator.

## Resources

What this job produces and consumes:

- Category: Merchant Jobs
- **Produces:**
  - +1 Supplies
  - +2.5 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +1, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2.5

## Modifiers

- **Planet Modifier:**
  - +500 Amenities
- **Triggered Country Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Country flag *"sth_job_bonus_greed_4"* is set
  - **Modifier:**
    - +0% Empire Size from Districts
    - +0.25 Leader Capacity

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is free
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Shackled Holo: **no**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 1000
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:

## Provided by (2)

Buildings, districts and deposits whose modifiers add this job (`job_liquidator_add`):

### Buildings (2)

- [The Sacred Marketplace](https://www.stnewhorizons.org/ai/buildings/building_coporate_palace_1_ferengi.md) (`building_coporate_palace_1_ferengi`): +300 (planet modifier)
- [The Tower of Commerce](https://www.stnewhorizons.org/ai/buildings/building_galactic_exchange_ferengi.md) (`building_galactic_exchange_ferengi`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
