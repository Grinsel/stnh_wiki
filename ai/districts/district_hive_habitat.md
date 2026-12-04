# Hive Bio Dwelling

- **Type:** District
- **ID:** `district_hive_habitat`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_hive_habitat](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_hive_habitat)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **File:** `sth_01_housing_districts.txt`

## Description

An organic compound in which the native species of this planet and commune.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +50 Supplies
- **Upkeep:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Is player-controlled
    - **The star system:**
      - **Not:** Star flag *"fluidic_space"* is set
  - +1 Supplies

## Jobs provided (1)

Job slots this district adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Undine Caretaker](https://www.stnewhorizons.org/ai/jobs/soldier_UND.md) (`soldier_UND`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -1

## Modifiers

- **Planet Modifier:**
  - +2500 Housing
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has researched **Anti-Gravity Construction**
  - **Modifier:**
    - +100 Soldier UND Jobs

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **Any one of:**
  - **The owner:**
    - Is Undine Empire: **yes**
  - Uses District Set: Bio World

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
