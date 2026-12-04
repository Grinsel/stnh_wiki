# Ambassador

- **Type:** Job
- **ID:** `ambassador`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=ambassador](https://www.stnewhorizons.org/economy.html?tab=jobs&select=ambassador)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_administrator`
- **File:** `STH_jobs.txt`

## Description

Ambassadors represent their entire world upon the democratic Federation Council.

## Resources

What this job produces and consumes:

- Category: Administrator Jobs
- **Produces:**
  - +1 Supplies
  - +2.5 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +1, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2.5

## Modifiers

- **Triggered Country Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Country flag *"sth_job_bonus_federation_5"* is set
  - **Modifier:**
    - +5 Country Trust Cap Add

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

Buildings, districts and deposits whose modifiers add this job (`job_ambassador_add`):

### Buildings (2)

- [Embassy Complex](https://www.stnewhorizons.org/ai/buildings/building_government_1_federation.md) (`building_government_1_federation`): +100 (triggered planet modifier, only while its condition is met)
- [Federation Embassy](https://www.stnewhorizons.org/ai/buildings/holding_embassy_fed.md) (`holding_embassy_fed`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
