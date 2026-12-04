# Merchant

- **Type:** Job
- **ID:** `merchant`
- **Listed in:** [Jobs > ruler](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=merchant](https://www.stnewhorizons.org/economy.html?tab=jobs&select=merchant)

## Info

- **Category:** `ruler`
- **Capped by Modifier:** No
- **Icon:** `job_merchant`
- **File:** `STH_jobs.txt`

## Description

The richest merchants often have a political influence far exceeding their wealth.

## Resources

What this job produces and consumes:

- Category: Merchant Jobs
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has civic **Merchant Guilds**
  - +2 Unity

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

- **Planet Modifier:**
  - +500 Amenities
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

- Base priority: 1000
- **Less likely (x0.01)** if Has Citizenship Rights:
- **More likely (x1.5)** if Is Ruler Material:
- **Less likely (x0.5)** if Poor Ruler Material:

## Provided by (6)

Buildings, districts and deposits whose modifiers add this job (`job_merchant_add`):

### Buildings (6)

- [Bank of Bolias Headquarters](https://www.stnewhorizons.org/ai/buildings/building_bolias_bank_HQ_1.md) (`building_bolias_bank_HQ_1`): +100 (planet modifier)
- [Commercial Complex](https://www.stnewhorizons.org/ai/buildings/building_commercial_capital_3.md) (`building_commercial_capital_3`): +100 (planet modifier)
- [Commercial Capital](https://www.stnewhorizons.org/ai/buildings/building_commercial_capital_4.md) (`building_commercial_capital_4`): +100 (planet modifier)
- [Main Commercial Capital](https://www.stnewhorizons.org/ai/buildings/building_commercial_capital_5.md) (`building_commercial_capital_5`): +100 (planet modifier)
- [Commercial Forum](https://www.stnewhorizons.org/ai/buildings/building_commercial_forum.md) (`building_commercial_forum`): +100 (planet modifier)
- [Galactic Stock Exchange](https://www.stnewhorizons.org/ai/buildings/building_galactic_exchange.md) (`building_galactic_exchange`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
