# Mining District

- **Type:** District
- **ID:** `district_spec_just_mining`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_spec_just_mining](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_spec_just_mining)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 5
- **File:** `sth_specialization_districts.txt`

## Description

Raw materials are extracted from deep within the ground in this district in massive boreholes extending deep under the surface.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +250 Minerals
- **Upkeep:**
  - **Trigger:**
    - **The owner:**
      - Is player-controlled
  - +1 Deuterium

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Deuterium](https://www.stnewhorizons.org/ai/resources/sr_deuterium.md) (`sr_deuterium`) -1
- **Modifies resources (2):**
  - +0.5 Output of [Alloys](https://www.stnewhorizons.org/ai/resources/alloys.md) (`alloys`) (`planet_miners_alloys_produces_add`, planet modifier)
  - +25% Output of [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) (`planet_miners_minerals_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +25% Miners Minerals Production
  - +0.5 Miners Alloys Production

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Does not have a drone authority
- Has active modifier **Forge**

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
