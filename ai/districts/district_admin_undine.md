# Psi Commune

- **Type:** District
- **ID:** `district_admin_undine`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_admin_undine](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_admin_undine)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 5
- **File:** `sth_specialization_districts.txt`

## Description

Communes where Psi Masters can telepathically organise the horde.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Districts
- **Cost:**
  - +100 Minerals
  - +50 Supplies
- **Upkeep:**
  - +10 Energy Credits
  - +25 Supplies

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Supplies](https://www.stnewhorizons.org/ai/resources/consumer_goods.md) (`consumer_goods`) -25, [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -10
- **Modifies resources (2):**
  - +5% Output of [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) (`planet_technician_energy_produces_mult`, planet modifier)
  - +5% Output of [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) (`planet_jobs_unity_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +3% Metallurgists Production
  - +100 Housing
  - +5% Technician Energy Production
  - +5% Unity from Jobs
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Country flag *"sth_has_tech_society_galactic_408"* is set
  - **Modifier:**
    - +1% Trained Officers Production
    - +5% Complex Drone Production

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Species class is **Non-humanoid**
- Is Bio Claimed Planet: **yes**

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
