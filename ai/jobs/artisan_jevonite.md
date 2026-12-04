# Jevonite Jeweller

- **Type:** Job
- **ID:** `artisan_jevonite`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=artisan_jevonite](https://www.stnewhorizons.org/economy.html?tab=jobs&select=artisan_jevonite)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_artisan`
- **File:** `STH_jobs.txt`

## Description

Jevonite is a rare and highly prized mineral stone found in some Cardassian worlds, with only the most skilled jewellers able to shape it.

## Resources

What this job produces and consumes:

- Category: Artisan Jobs
- **Produces:**
  - +10 Luxuries
  - +2 Unity
  - +6 Supplies

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) +6, [Luxuries](https://www.stnewhorizons.org/ai/resources/sr_luxuries.md) (`sr_luxuries`) +10, [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Country flag *"sth_job_bonus_holographic_2"* is set
  - **Modifier:**
    - +10% Consumer Goods from Jobs

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 25
- Mult: Value:Job Weights Modifier
- `JOB = true`
- `artisan = true`
- `RESOURCE = true`
- `consumer_goods = true`
- **More likely (x2)** if Is enslaved AND Can Take Servant Job:
- **More likely (x1.2)** if
  - The planet exists
  - **The planet:**
    - Has Available Jobs: Artisan
  - The owner exists
  - **The owner:**
    - Is AI-controlled
    - **Has Monthly Income:**
      - Resource: Supplies
      - Value: fewer than 5

## Provided by (1)

Buildings, districts and deposits whose modifiers add this job (`job_artisan_jevonite_add`):

### Buildings (1)

- [Jevonite Artisan Shop](https://www.stnewhorizons.org/ai/buildings/building_javonite_jewellery_1.md) (`building_javonite_jewellery_1`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
