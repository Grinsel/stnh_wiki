# Dig Site

- **Type:** District
- **ID:** `district_admin_spec_retreat_dig`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_admin_spec_retreat_dig](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_admin_spec_retreat_dig)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 5
- **File:** `sth_specialization_districts.txt`

## Description

Large dig sites uncovering the ruins of a world and society long past.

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
  - +2 Luxuries
- **Produces:**
  - +0.1 Minor Artifacts

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Minor Artifacts](https://www.stnewhorizons.org/ai/resources/minor_artifacts.md) (`minor_artifacts`) +0.1
- **Upkeep:** [Luxuries](https://www.stnewhorizons.org/ai/resources/sr_luxuries.md) (`sr_luxuries`) -2
- **Modifies resources (1):**
  - +15% Output of [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) (`planet_jobs_unity_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +15% Unity from Jobs
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has researched **Paradise Planet**
  - **Modifier:**
    - +5% Unity from Jobs

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Does not have a drone authority
- Has active modifier **Museum World**

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
