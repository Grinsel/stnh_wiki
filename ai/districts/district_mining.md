# Industrial District

- **Type:** District
- **ID:** `district_mining`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_mining](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_mining)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 1
- **File:** `sth_03_mining_districts.txt`

## Description

Multistory facilities entirely dedicated to the production of industrial material.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Deuterium
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has researched **Gouge Mining**
  - +3 Minerals

## Jobs provided (1)

Job slots this district adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Mining Drone](https://www.stnewhorizons.org/ai/jobs/mining_drone.md) (`mining_drone`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) +3
- **Upkeep:** [Deuterium](https://www.stnewhorizons.org/ai/resources/sr_deuterium.md) (`sr_deuterium`) -1
- **Modifies resources (3):**
  - +3% Output of [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) (`planet_metallurgists_alloys_produces_mult`, planet modifier)
  - +3% Output of [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) (`planet_artisans_consumer_goods_produces_mult`, planet modifier)
  - +3% Output of [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) (`planet_miners_minerals_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +3% Miners Minerals Production
  - +3% Alloys from Metallurgists
  - +3% Artisans Consumer Goods Production
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has a drone authority
  - **Modifier:**
    - +200 Mining Drone Jobs

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Uses Regular Mining District: **yes**
- Is Hostile Underground Planet: **no**
- Has Standard Industrial District: **yes**
- **Not:** Has Carrier Flag: Pjem Planet
- **Not:** Planet class is **Arkship**

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
