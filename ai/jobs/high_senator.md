# Continuing Committee Senator

- **Type:** Job
- **ID:** `high_senator`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=high_senator](https://www.stnewhorizons.org/economy.html?tab=jobs&select=high_senator)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_administrator`
- **File:** `STH_jobs.txt`

## Description

Highly placed and senior senators eventually become members in the powerful and secretive Continuing Committee - the highest governing body in the Empire. The Committee acts as a regulatory body, capable of keeping both the Senate and even the Praetor in check.

## Resources

What this job produces and consumes:

- Category: Administrator Jobs
- **Produces:**
  - +1 Supplies
  - +4 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +1, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +4

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +500 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`
- **Triggered Country Modifier:**
  - **Potential:**
    - **The planet:**
      - The owner exists
      - **The owner:**
        - Country flag *"sth_job_bonus_cunning_4"* is set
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

- Base priority: 2000
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:

## Provided by (5)

Buildings, districts and deposits whose modifiers add this job (`job_high_senator_add`):

### Buildings (5)

- [Romulan Senate](https://www.stnewhorizons.org/ai/buildings/building_government_1_romulan.md) (`building_government_1_romulan`): +100 (planet modifier)
- [Romulan Senate](https://www.stnewhorizons.org/ai/buildings/building_government_1_romulan.md) (`building_government_1_romulan`): +100 (triggered planet modifier, only while its condition is met)
- [Tal Shiar HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_1_romulan.md) (`building_secret_1_romulan`): +100 (planet modifier)
- [Renovated Tal Shiar HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_2_romulan.md) (`building_secret_2_romulan`): +200 (planet modifier)
- [Enhanced Tal Shiar HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_3_romulan.md) (`building_secret_3_romulan`): +300 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
