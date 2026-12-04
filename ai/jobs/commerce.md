# Trader

- **Type:** Job
- **ID:** `commerce`
- **Listed in:** [Jobs > specialist](https://www.stnewhorizons.org/ai/jobs/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=jobs&select=commerce](https://www.stnewhorizons.org/economy.html?tab=jobs&select=commerce)

## Info

- **Category:** `specialist`
- **Capped by Modifier:** No
- **Icon:** `job_executive`
- **File:** `STH_jobs.txt`

## Description

Buying low and selling high, traders can sniff out a profit.

## Resources

What this job produces and consumes:

- Category: Executive Jobs
- **Upkeep:**
  - +0.5 Latinum
- **Produces:**
  - +3 Latinum

## Resource links

How this job appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Latinum](https://www.stnewhorizons.org/ai/resources/sr_latinum.md) (`sr_latinum`) +3
- **Upkeep:** [Latinum](https://www.stnewhorizons.org/ai/resources/sr_latinum.md) (`sr_latinum`) -0.5
- **Modifies resources (1):**
  - +2% Output of [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) (`planet_buildings_consumer_goods_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +2% Buildings Consumer Goods Production
- **Triggered Planet Modifier:**
  - **Potential:**
    - **The planet:**
      - **Any one of:**
        - Has Any Starport Decision: **no**
        - Has Carrier Flag: Starport importing Magnesite
        - Has Carrier Flag: Starport importing Topaline
        - Has Carrier Flag: Starport importing Kemocite
        - Has Carrier Flag: Starport importing Tallonian Crystals
        - Has Carrier Flag: Starport Duranium
        - Has Carrier Flag: Starport Cordrazine
        - Has Carrier Flag: Starport importing Trellium
        - Has Carrier Flag: Starport Luxuries
        - Has Carrier Flag: Starport importing Deuterium
        - Has Carrier Flag: Starport Water
        - Has Carrier Flag: Starport Dilithium
        - Has Carrier Flag: Starport Crew
  - **Modifier:**
    - +2% Buildings Consumer Goods Production

## Possible (pre-triggers)

Basic conditions a pop must meet to take this job (`possible_pre_triggers`):

- Has an owner
- Is not being purged
- Is not being assimilated
- Is sapient

## Possible

Further conditions for a pop to work this job (`possible`):

- Is Shackled Holo: **no**

## Weight

How strongly pops are drawn to this job (`weight`):

- Base priority: 10
- **Less likely (x0.2)** if Has Citizenship Rights:
- **Less likely (x0.1)** if Can Take Servant Job:
- **Less likely (x0.1)** if
  - Is enslaved
  - **Has Slavery Type:**
    - Type: Indentured Servitude

## Provided by (13)

Buildings, districts and deposits whose modifiers add this job (`job_commerce_add`):

### Buildings (13)

- [Commercial Complex](https://www.stnewhorizons.org/ai/buildings/building_commercial_capital_3.md) (`building_commercial_capital_3`): +600 (planet modifier)
- [Commercial Capital](https://www.stnewhorizons.org/ai/buildings/building_commercial_capital_4.md) (`building_commercial_capital_4`): +600 (planet modifier)
- [Main Commercial Capital](https://www.stnewhorizons.org/ai/buildings/building_commercial_capital_5.md) (`building_commercial_capital_5`): +600 (planet modifier)
- [Ketracel-White Refinery](https://www.stnewhorizons.org/ai/buildings/building_ketracel_white_refinery_1.md) (`building_ketracel_white_refinery_1`): +200 (triggered planet modifier, only while its condition is met)
- [The Great Link](https://www.stnewhorizons.org/ai/buildings/building_link_capital_2.md) (`building_link_capital_2`): +100 (planet modifier)
- [Resort Centre](https://www.stnewhorizons.org/ai/buildings/building_resort_capital_2.md) (`building_resort_capital_2`): +100 (planet modifier)
- [Resort Nexus](https://www.stnewhorizons.org/ai/buildings/building_resort_capital_3.md) (`building_resort_capital_3`): +100 (planet modifier)
- [Galactic Leisure Hub](https://www.stnewhorizons.org/ai/buildings/building_resort_capital_4.md) (`building_resort_capital_4`): +100 (planet modifier)
- [The Omni-Resort](https://www.stnewhorizons.org/ai/buildings/building_resort_capital_5.md) (`building_resort_capital_5`): +300 (planet modifier)
- [Starport](https://www.stnewhorizons.org/ai/buildings/building_starport_2.md) (`building_starport_2`): +300 (triggered planet modifier, only while its condition is met)
- [Commercial Hub](https://www.stnewhorizons.org/ai/buildings/building_starport_3.md) (`building_starport_3`): +400 (triggered planet modifier, only while its condition is met)
- [Commercial Nexus](https://www.stnewhorizons.org/ai/buildings/building_starport_4.md) (`building_starport_4`): +400 (triggered planet modifier, only while its condition is met)
- [Hunter's Cabin](https://www.stnewhorizons.org/ai/buildings/building_wilderness_capital_2.md) (`building_wilderness_capital_2`): +100 (planet modifier)

---

[Jobs index](https://www.stnewhorizons.org/ai/jobs/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
