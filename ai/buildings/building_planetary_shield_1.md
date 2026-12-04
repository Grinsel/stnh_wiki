# Bunker Network

- **Type:** Building
- **ID:** `building_planetary_shield_1`
- **Listed in:** [Buildings > Army](https://www.stnewhorizons.org/ai/buildings/groups/army.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_planetary_shield_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_planetary_shield_1)

## Properties

- **Category:** Army (`army`)
- **Build Time:** 120 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `fortress`
- **Icon:** `building_planetary_shield_2`
- **File:** `STH_buildings.txt`

## Description

Military Facility This system of disguised bunkers and safehouses, connected by a network of self-powered transporters, allows for rapid redeployment of troops and advanced guerilla tactics. This building is equivalent to a level 1 Military Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Global Defense Initiative](https://www.stnewhorizons.org/ai/tech/tech_society_global_394.md) (`tech_society_global_394`)

## Upgrades To

- [Active Planetary Defense System](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_2.md) (`building_planetary_shield_2`)

## Upgrade chain (4 levels)

1. [Bunker Network](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_1.md) (`building_planetary_shield_1`) (this building)
2. [Active Planetary Defense System](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_2.md) (`building_planetary_shield_2`)
3. [Planetary Shield Generator](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_3.md) (`building_planetary_shield_3`)
4. [Aldea Planetary Cloak](https://www.stnewhorizons.org/ai/buildings/building_planetary_shield_4.md) (`building_planetary_shield_4`)

## Resources

Cost to build, upkeep and production:

- Category: Fortresses
- **Cost:**
  - +200 Minerals
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has Active Tradition: Resistance is Frugal
  - +3 Unity

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Soldier](https://www.stnewhorizons.org/ai/jobs/soldier.md) (`soldier`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Unity](https://www.stnewhorizons.org/ai/resources/unity.md) (`unity`) +3

## Modifiers

- **Planet Modifier:**
  - -25% Orbital Bombardment Damage
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has Unique Soldier: **no**
  - **Modifier:**
    - +100 Soldier Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Is Assimilator Tech: **no**
- **None of these:**
  - Is Voth Ark Or City Ship: **yes**
  - Has active modifier **Demilitarised Planet**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
