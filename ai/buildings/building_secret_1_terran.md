# Imperial Intelligence HQ

- **Type:** Building
- **ID:** `building_secret_1_terran`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_secret_1_terran](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_secret_1_terran)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 120 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `government`, `urban`, `fortress`
- **Icon:** `building_secret_1_terran`
- **File:** `STH_espionage_buildings.txt`

## Description

Government Facility Imperial Intelligence, also referred to as Starfleet Intelligence or Imperial Security, is a law-enforcement and intelligence agency of the Terran Empire that is charged with matters of state security and ensuring the loyalty of citizens to the Empire. This building is equivalent to a level 1 Government Facility.

## Prerequisites

No technology required.

## Upgrades To

- [Renovated Imperial Intelligence HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_2_terran.md) (`building_secret_2_terran`)

## Upgrade chain (3 levels)

1. [Imperial Intelligence HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_1_terran.md) (`building_secret_1_terran`) (this building)
2. [Renovated Imperial Intelligence HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_2_terran.md) (`building_secret_2_terran`)
3. [Enhanced Imperial Intelligence HQ](https://www.stnewhorizons.org/ai/buildings/building_secret_3_terran.md) (`building_secret_3_terran`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +400 Minerals
- **Produces:**
  - +2 Unity

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Admiral](https://www.stnewhorizons.org/ai/jobs/admiral.md) (`admiral`): +100 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2

## Modifiers

- **Planet Modifier:**
  - +100 Admiral Jobs
  - +5 Stability
- **Country Modifier:**
  - +1 Envoys
  - +5 Base Intel
  - +2 Intel Decryption

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Country flag *"terran_empire"* is set
- The owner exists
- **The owner:**
  - Is Evil Earth Empire: **yes**
  - **Not:** Country flag *"confederacy_of_earth"* is set
- **Any one of:**
  - Is the capital world
  - **The planet:**
    - Has Carrier Flag: Sol Earth
  - Has deposit **London**

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having at least a level 2 capital facility to support it.: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
