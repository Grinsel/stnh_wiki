# Bio Cultivation Zone

- **Type:** District
- **ID:** `district_farming_undine`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming_undine](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_farming_undine)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 3
- **File:** `sth_02_farming_districts.txt`

## Description

Vast reserves of untapped Bio-matter ready to be harvested.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has researched **Solar Reef**
  - +3 Food

## Jobs provided (1)

Job slots this district adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Biomass Gatherer](https://www.stnewhorizons.org/ai/jobs/farmer_undine.md) (`farmer_undine`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) +3
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1
- **Modifies resources (2):**
  - +5% Output of [Food](https://www.stnewhorizons.org/ai/resources/food.md) (`food`) (`planet_farmers_food_produces_mult`, planet modifier)
  - +5% Output of [Trained Officers](https://www.stnewhorizons.org/ai/resources/sr_crew.md) (`sr_crew`) (`planet_jobs_sr_crew_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +5% Food from Farmers
  - +5% Trained Officers Production
  - +100 Housing
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Is Undine Empire: **yes**
  - **Modifier:**
    - +200 Farmer Undine Jobs

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Is Undine Empire: **yes**
- Uses District Set: Bio World

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
