# Monument of Triumph

- **Type:** Building
- **ID:** `building_central_plaza_terran_1`
- **Listed in:** [Buildings > Unity](https://www.stnewhorizons.org/ai/buildings/groups/unity.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_central_plaza_terran_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_central_plaza_terran_1)

## Properties

- **Category:** Unity (`unity`)
- **Build Time:** 120 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `unity`, `fortress`
- **Icon:** `building_central_plaza_terran_1`
- **File:** `STH_buildings.txt`

## Description

Unity Building A monument to commemorate the triumphs of the Terran Empire, as well as collections of achievements that citizens can admire and aspire to. This building is equivalent to a level 1 Unity Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Bureau of Colonial Affairs](https://www.stnewhorizons.org/ai/tech/tech_society_12666.md) (`tech_society_12666`)

## Upgrades To

- [Site of Triumph](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_terran_2.md) (`building_central_plaza_terran_2`)

## Upgrade chain (4 levels)

1. [Monument of Triumph](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_terran_1.md) (`building_central_plaza_terran_1`) (this building)
2. [Site of Triumph](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_terran_2.md) (`building_central_plaza_terran_2`)
3. [Plaza of Triumph](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_terran_3.md) (`building_central_plaza_terran_3`)
4. [Nexus of Triumph](https://www.stnewhorizons.org/ai/buildings/building_central_plaza_terran_4.md) (`building_central_plaza_terran_4`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits
- **Produces:**
  - **Trigger:**
    - The owner exists
  - +2 Unity
  - Multiplier: Owner.Trigger:Num Ascension Perks

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Artist](https://www.stnewhorizons.org/ai/jobs/culture_worker.md) (`culture_worker`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +2
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +200 Artist Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Evil Earth Empire: **yes**
  - **Not:** Country flag *"confederacy_of_earth"* is set

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having at least a level 2 capital facility to support it.: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
