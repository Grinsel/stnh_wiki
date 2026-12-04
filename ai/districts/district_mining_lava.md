# Crystal Processing District

- **Type:** District
- **ID:** `district_mining_lava`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_mining_lava](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_mining_lava)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 1
- **File:** `sth_03_mining_districts.txt`

## Description

Where rare crystals are meticulously honed, their radiant secrets revealed through precision engineering.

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
  - +4 Minerals

## Jobs provided (1)

Job slots this district adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Mining Drone](https://www.stnewhorizons.org/ai/jobs/mining_drone.md) (`mining_drone`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) +4
- **Upkeep:** [Deuterium](https://www.stnewhorizons.org/ai/resources/sr_deuterium.md) (`sr_deuterium`) -1
- **Modifies resources (4):**
  - +1 Output of [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) (`planet_metallurgists_alloys_produces_add`, planet modifier)
  - +3% Output of [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) (`planet_metallurgists_alloys_produces_mult`, planet modifier)
  - +1 Output of [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) (`planet_miners_minerals_produces_add`, planet modifier)
  - +3% Output of [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) (`planet_miners_minerals_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +1 Metallurgists Alloys Production
  - +1 Miners Minerals Production
  - +3% Miners Minerals Production
  - +3% Alloys from Metallurgists
  - +3% Artisans Production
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
  - **Owner Species:**
    - Species class is **Crystalline**
- Is Hostile Underground Planet: **no**
- Has Standard Industrial District: **yes**
- **Not:** Has Carrier Flag: Pjem Planet

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
