# Skunkworks

- **Type:** District
- **ID:** `district_admin_spec_fortress_naval`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_admin_spec_fortress_naval](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_admin_spec_fortress_naval)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 5
- **File:** `sth_specialization_districts.txt`

## Description

Prototypes and new experimental designs are constructed and trialed within the Skunkworks.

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

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Luxuries](https://www.stnewhorizons.org/ai/resources/sr_luxuries.md) (`sr_luxuries`) -2
- **Modifies resources (2):**
  - +5% Output of [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) (`planet_technician_energy_produces_mult`, planet modifier)
  - +10% Output of [Engineering Research](https://www.stnewhorizons.org/ai/resources/engineering_research.md) (`engineering_research`) (`planet_researchers_engineering_research_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +10% Researchers Engineering Research Production
  - +5% Metallurgists Production
  - +5% Technician Energy Production

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Does not have a drone authority
- Has active modifier **Fortress World**

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
