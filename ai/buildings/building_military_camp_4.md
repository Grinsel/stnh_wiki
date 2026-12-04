# Fortress

- **Type:** Building
- **ID:** `building_military_camp_4`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_military_camp_4](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_military_camp_4)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 480 days
- **Capital building:** No
- **Can be built:** No
- **Can be demolished:** Yes
- **Building sets:** `fortress`
- **Icon:** `building_fortress`
- **File:** `STH_buildings.txt`

## Description

Military Facility A massive hardened and purpose built set of structures with large tunnel complexes under the surface allow for entire armies of units to be stationed in this fortress, able to defend against massed assaults by invading armies. This building is equivalent to a level 4 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Command School](https://www.stnewhorizons.org/ai/tech/tech_society_02247.md) (`tech_society_02247`)

## Upgraded from

- [Stronghold](https://www.stnewhorizons.org/ai/buildings/building_military_camp_3.md) (`building_military_camp_3`)

## Upgrade chain (4 levels)

1. [Local Garrison](https://www.stnewhorizons.org/ai/buildings/building_military_camp_1.md) (`building_military_camp_1`)
2. [Division Headquarters](https://www.stnewhorizons.org/ai/buildings/building_military_camp_2.md) (`building_military_camp_2`)
3. [Stronghold](https://www.stnewhorizons.org/ai/buildings/building_military_camp_3.md) (`building_military_camp_3`)
4. [Fortress](https://www.stnewhorizons.org/ai/buildings/building_military_camp_4.md) (`building_military_camp_4`) (this building)

## Resources

Cost to build, upkeep and production:

- Category: Fortresses
- **Cost:**
  - +500 Minerals
- **Upkeep:**
  - +6 Energy Credits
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
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -6

## Modifiers

- **Planet Modifier:**
  - +4 Defense Armies
- **Country Modifier:**
  - +40 Naval Capacity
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
