# Citadel of Faith

- **Type:** Building
- **ID:** `building_central_temple_4`
- **Listed in:** [Buildings > Unity](https://www.stnewhorizons.org/ai/buildings/groups/unity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_central_temple_4](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_central_temple_4)

## Properties

- **Category:** Unity (`unity`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `unity`
- **Icon:** `building_central_temple_4`
- **File:** `STH_buildings.txt`

## Description

Unity Building A great beacon of faith that eclipses all others. Citizens take pilgrimages to the Citadel of Faith from nearby worlds just to experience the spiritual harmony that the temple provides. This building is equivalent to a level 4 Unity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Local Subspace-Radio Forum](https://www.stnewhorizons.org/ai/tech/tech_society_new_worlds_1166.md) (`tech_society_new_worlds_1166`)

## Upgraded from

- [Sacred Nexus](https://www.stnewhorizons.org/ai/buildings/building_central_temple_3.md) (`building_central_temple_3`)

## Upgrade chain (4 levels)

1. [Temple](https://www.stnewhorizons.org/ai/buildings/building_central_temple_1.md) (`building_central_temple_1`)
2. [Holo-Temple](https://www.stnewhorizons.org/ai/buildings/building_central_temple_2.md) (`building_central_temple_2`)
3. [Sacred Nexus](https://www.stnewhorizons.org/ai/buildings/building_central_temple_3.md) (`building_central_temple_3`)
4. [Citadel of Faith](https://www.stnewhorizons.org/ai/buildings/building_central_temple_4.md) (`building_central_temple_4`) (this building)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +800 Minerals
- **Upkeep:**
  - +6 Energy Credits
- **Produces:**
  - **Trigger:**
    - The owner exists
  - +2 Unity
  - Multiplier: Owner.Trigger:Num Ascension Perks

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Priest](https://www.stnewhorizons.org/ai/jobs/priest.md) (`priest`): +400 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -6
- **Modifies resources (1):**
  - +5% Output of [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) (`planet_jobs_unity_produces_mult`, planet modifier)

## Modifiers

- **Planet Modifier:**
  - +5% Unity from Jobs
  - +400 Priest Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Has Unique Unity Religious Building: **yes**

## Allow

Conditions that must be met to build it (`allow`):

- Requires Capital 5: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
