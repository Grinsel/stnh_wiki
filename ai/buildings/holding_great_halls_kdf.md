# Imperials Halls

- **Type:** Building
- **ID:** `holding_great_halls_kdf`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_great_halls_kdf](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_great_halls_kdf)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `building_embassy_KDF`
- **File:** `STH_overlord_holdings.txt`

## Description

Overlord Building The Empire maintains tight control over the all worlds that mend the knee to Qo'noS. The Imperial Halls provide a chance for the Great Houses to liaise with the Imperial might back on the homeworld. This building is equivalent to a level 1 Overlord Building.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Holdings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +2 Energy Credits
- **Produces:**
  - **Trigger:**
    - Has deposit **Dilithium Caverns**
  - +3 Dilithium

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Imperial Overseer](https://www.stnewhorizons.org/ai/jobs/overlord_ambassador_kdf.md) (`overlord_ambassador_kdf`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Dilithium](https://www.stnewhorizons.org/ai/resources/sr_dilithium.md) (`sr_dilithium`) +3
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2

## Modifiers

- **Planet Modifier:**
  - -10 Crime
  - -1 Monthly Loyalty
  - -0.05 Happiness
  - +5 Stability
  - +1 Defense Armies
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner -> The overlord exists
    - **The owner -> The overlord:**
      - Is not a Gestalt Consciousness
  - +200 Overlord Ambassador Kdf Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner -> The overlord exists
- **The owner -> The overlord:**
  - Country flag *"klingon_empire"* is set

## Allow

Conditions that must be met to build it (`allow`):

- The planet exists
- **The planet:**
  - Is the capital world

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
