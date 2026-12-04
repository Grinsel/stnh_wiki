# Stronghold

- **Type:** Building
- **ID:** `building_military_camp_3`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_military_camp_3](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_military_camp_3)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `fortress`
- **Icon:** `building_fortress`
- **File:** `STH_buildings.txt`

## Description

Military Facility The headquarters of our orbital armies is a fortified command and control stronghold, filled with numerous divisions of defensive troops capable of coordinating the defences across the entire planet. This building is equivalent to a level 3 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Corporate Ethos](https://www.stnewhorizons.org/ai/tech/tech_society_12287.md) (`tech_society_12287`)

## Upgrades To

- [Fortress](https://www.stnewhorizons.org/ai/buildings/building_military_camp_4.md) (`building_military_camp_4`)

## Upgraded from

- [Division Headquarters](https://www.stnewhorizons.org/ai/buildings/building_military_camp_2.md) (`building_military_camp_2`)

## Upgrade chain (4 levels)

1. [Local Garrison](https://www.stnewhorizons.org/ai/buildings/building_military_camp_1.md) (`building_military_camp_1`)
2. [Division Headquarters](https://www.stnewhorizons.org/ai/buildings/building_military_camp_2.md) (`building_military_camp_2`)
3. [Stronghold](https://www.stnewhorizons.org/ai/buildings/building_military_camp_3.md) (`building_military_camp_3`) (this building)
4. [Fortress](https://www.stnewhorizons.org/ai/buildings/building_military_camp_4.md) (`building_military_camp_4`)

## Resources

Cost to build, upkeep and production:

- Category: Fortresses
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +4 Energy Credits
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
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -4

## Modifiers

- **Planet Modifier:**
  - +3 Defense Armies
- **Country Modifier:**
  - +30 Naval Capacity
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
