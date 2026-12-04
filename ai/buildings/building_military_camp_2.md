# Division Headquarters

- **Type:** Building
- **ID:** `building_military_camp_2`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_military_camp_2](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_military_camp_2)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `fortress`
- **Icon:** `building_stronghold`
- **File:** `STH_buildings.txt`

## Description

Military Facility Improvements to the garrison allow for a more permanent defensive force to be stationed in this system at the Division Headquarters, which is able to respond to any assaults rapidly across the planet. This building is equivalent to a level 2 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Global Defense Initiative](https://www.stnewhorizons.org/ai/tech/tech_society_global_394.md) (`tech_society_global_394`)

## Upgrades To

- [Stronghold](https://www.stnewhorizons.org/ai/buildings/building_military_camp_3.md) (`building_military_camp_3`)

## Upgraded from

- [Local Garrison](https://www.stnewhorizons.org/ai/buildings/building_military_camp_1.md) (`building_military_camp_1`)

## Upgrade chain (4 levels)

1. [Local Garrison](https://www.stnewhorizons.org/ai/buildings/building_military_camp_1.md) (`building_military_camp_1`)
2. [Division Headquarters](https://www.stnewhorizons.org/ai/buildings/building_military_camp_2.md) (`building_military_camp_2`) (this building)
3. [Stronghold](https://www.stnewhorizons.org/ai/buildings/building_military_camp_3.md) (`building_military_camp_3`)
4. [Fortress](https://www.stnewhorizons.org/ai/buildings/building_military_camp_4.md) (`building_military_camp_4`)

## Resources

Cost to build, upkeep and production:

- Category: Fortresses
- **Cost:**
  - +300 Minerals
- **Upkeep:**
  - +2.5 Energy Credits
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has Active Tradition: Strength of Will
  - +3 Unity

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Soldier](https://www.stnewhorizons.org/ai/jobs/soldier.md) (`soldier`): +300 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +3
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -2.5

## Modifiers

- **Planet Modifier:**
  - +2 Defense Armies
- **Country Modifier:**
  - +20 Naval Capacity
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Does not have a drone authority
  - **Modifier:**
    - +300 Soldier Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Assimilator Tech: **no**
- **None of these:**
  - Is Voth Ark Or City Ship: **yes**
  - Has active modifier **Demilitarised Planet**
- Non Standard Non Industrial Capitals: **no**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
