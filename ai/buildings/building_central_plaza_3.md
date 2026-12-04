# Cultural Forum

- **Type:** Building
- **ID:** `building_central_plaza_3`
- **Listed in:** [Buildings > Unity](https://www.stnewhorizons.org/ai/buildings/groups/unity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_central_plaza_3](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_central_plaza_3)

## Properties

- **Category:** Unity (`unity`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `urban`, `unity`
- **Icon:** `building_central_plaza_2`
- **File:** `STH_buildings.txt`

## Description

Unity Building Large areas, perfect for gatherings and exchanges of local cultures allow for a place where our population is united. This building is equivalent to a level 3 Unity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Distributed Local Governance](https://www.stnewhorizons.org/ai/tech/tech_society_distributed_390.md) (`tech_society_distributed_390`)

## Upgrades To

- [Cultural Nexus](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_4.md) (`building_central_plaza_4`)

## Upgraded from

- [Cultural Plaza](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_2.md) (`building_central_plaza_2`)

## Upgrade chain (4 levels)

1. [Heroic Landmark](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_1.md) (`building_central_plaza_1`)
2. [Cultural Plaza](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_2.md) (`building_central_plaza_2`)
3. [Cultural Forum](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_3.md) (`building_central_plaza_3`) (this building)
4. [Cultural Nexus](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_4.md) (`building_central_plaza_4`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +600 Minerals
- **Upkeep:**
  - +4 Energy Credits
- **Produces:**
  - **Trigger:**
    - The owner exists
  - +2 Unity
  - Multiplier: Owner.Trigger:Num Ascension Perks

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Artist](https://www.stnewhorizons.org/ai/jobs/culture_worker.md) (`culture_worker`): +400 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -4
- **Modifies resources (1):**
  - +5% Output of [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) (`planet_jobs_unity_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +5% Unity from Jobs
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - **None of these:**
        - Country flag *"tellarian_technocracy"* is set
        - Country flag *"talaxian_empire"* is set
  - **Modifier:**
    - +400 Artist Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Has Unique Unity Building: **no**

## Allow

Conditions that must be met to build it (`allow`):

- Requires Capital 4: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
