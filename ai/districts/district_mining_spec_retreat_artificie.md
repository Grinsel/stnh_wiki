# Artifice District

- **Type:** District
- **ID:** `district_mining_spec_retreat_artificie`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_mining_spec_retreat_artificie](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_mining_spec_retreat_artificie)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 5
- **File:** `sth_specialization_districts.txt`

## Description

High quality skilled craftsworkers known as artificers create unique crafts here.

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
- **Modifies resources (3):**
  - +10% Output of [Minor Artifacts](https://www.stnewhorizons.org/ai/resources/minor_artifacts.md) (`minor_artifacts`) (`planet_jobs_minor_artifacts_produces_mult`, planet modifier)
  - +10% Output of [Luxuries](https://www.stnewhorizons.org/ai/resources/sr_luxuries.md) (`sr_luxuries`) (`planet_jobs_sr_luxuries_produces_mult`, planet modifier)
  - +10% Output of [Time Crystal](https://www.stnewhorizons.org/ai/resources/sr_time_crystal.md) (`sr_time_crystal`) (`planet_jobs_sr_time_crystal_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +10% Luxuries Production
  - +15% Artisans Production
  - +10% Minor Artifacts Production
  - +10% Time Crystal Production

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Does not have a drone authority
- Has active modifier **Religious Colony** OR Has active modifier **Museum World** OR Has active modifier **P'Jem** OR Has Carrier Flag: Pjem Planet

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
